import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import crypto from "crypto";
import path from "path";
import fs from "fs";

const router = Router();

const DELIVERY_SECRET =
  process.env["FILE_DELIVERY_SECRET"] ?? "fallback_secret_change_me";
const TOKEN_TTL_MINUTES = 30;

// The product file to deliver — place your actual file at this path
// For demo, we'll serve a receipt/confirmation PDF placeholder
const PRODUCT_FILE_PATH = path.resolve(
  import.meta.dirname ?? __dirname,
  "../../../product-files/product.pdf",
);

const PRODUCT_FILES_DIR = path.resolve(
  import.meta.dirname ?? __dirname,
  "../../../product-files",
);

function generateDownloadToken(orderId: string): string {
  const expires = Date.now() + TOKEN_TTL_MINUTES * 60 * 1000;
  const payload = `${orderId}:${expires}`;
  const sig = crypto
    .createHmac("sha256", DELIVERY_SECRET)
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}:${sig}`).toString("base64url");
}

function verifyDownloadToken(
  token: string,
): { orderId: string; expires: number } | null {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(":");
    if (parts.length < 3) return null;

    const sig = parts.pop()!;
    const expires = Number(parts.pop()!);
    const orderId = parts.join(":");

    if (Date.now() > expires) return null;

    const payload = `${orderId}:${expires}`;
    const expectedSig = crypto
      .createHmac("sha256", DELIVERY_SECRET)
      .update(payload)
      .digest("hex");

    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
      return null;
    }

    return { orderId, expires };
  } catch {
    return null;
  }
}

router.get("/delivery/token/:orderId", async (req, res) => {
  const { orderId } = req.params;

  const order = await db.query.ordersTable.findFirst({
    where: eq(ordersTable.orderId, orderId),
  });

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  if (order.status !== "success") {
    res.status(402).json({ error: "Payment required to access this file" });
    return;
  }

  const token = generateDownloadToken(orderId);
  const expiresAt = new Date(
    Date.now() + TOKEN_TTL_MINUTES * 60 * 1000,
  ).toISOString();

  // Store the token for reference
  await db
    .update(ordersTable)
    .set({ downloadToken: token, downloadTokenExpiresAt: new Date(Date.now() + TOKEN_TTL_MINUTES * 60 * 1000), updatedAt: new Date() })
    .where(eq(ordersTable.orderId, orderId));

  res.json({
    token,
    expiresAt,
    downloadUrl: `/api/delivery/download/${token}`,
  });
});

router.get("/delivery/download/:token", async (req, res) => {
  const { token } = req.params;

  const verified = verifyDownloadToken(token);
  if (!verified) {
    res.status(401).json({ error: "Invalid or expired download token" });
    return;
  }

  const order = await db.query.ordersTable.findFirst({
    where: eq(ordersTable.orderId, verified.orderId),
  });

  if (!order || order.status !== "success") {
    res.status(402).json({ error: "Payment required" });
    return;
  }

  // Check for a product file specific to this order, then fall back to default
  const orderSpecificFile = path.join(
    PRODUCT_FILES_DIR,
    `${order.orderId}.pdf`,
  );
  const fileToServe = fs.existsSync(orderSpecificFile)
    ? orderSpecificFile
    : PRODUCT_FILE_PATH;

  if (!fs.existsSync(fileToServe)) {
    // Generate a simple text receipt if no file exists
    const receipt = generateTextReceipt(order);
    res.setHeader("Content-Type", "text/plain");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="receipt-${order.orderId}.txt"`,
    );
    res.send(receipt);
    return;
  }

  const fileName = path.basename(fileToServe);
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.sendFile(fileToServe);
});

function generateTextReceipt(order: {
  orderId: string;
  customerName: string;
  productName: string;
  amount: string;
  currency: string;
  transactionId: string | null;
  createdAt: Date;
}): string {
  return `
=================================================
           PAYMENT RECEIPT - SIFALO PAY
=================================================

Order ID:       ${order.orderId}
Product:        ${order.productName}
Customer:       ${order.customerName}

Amount Paid:    ${order.amount} ${order.currency}
Transaction ID: ${order.transactionId ?? "N/A"}
Date:           ${order.createdAt.toUTCString()}

Status:         PAYMENT CONFIRMED

Thank you for your purchase!

=================================================
        Powered by Sifalo Pay
=================================================
`.trim();
}

export default router;
