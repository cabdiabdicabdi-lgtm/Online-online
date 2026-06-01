import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { InitiatePaymentBody } from "@workspace/api-zod";

const router = Router();

const SIFALO_API_URL =
  process.env["SIFALO_API_URL"] ?? "https://api.sifalopay.com/gateway/";
const SIFALO_API_KEY = process.env["SIFALO_API_KEY"] ?? "";
const SIFALO_USERNAME = process.env["SIFALO_USERNAME"] ?? "";

const SUPPORTED_GATEWAYS = [
  { id: "edahab", name: "eDahab", country: "Somalia" },
  { id: "waafi", name: "Waafi", country: "Somalia" },
  { id: "sahal", name: "Sahal", country: "Somalia" },
  { id: "premier", name: "Premier Bank", country: "Somalia" },
  { id: "telesom", name: "Telesom", country: "Somalia (Somaliland)" },
  { id: "amtel", name: "Amtel", country: "Djibouti" },
  { id: "cbe", name: "CBE Birr", country: "Ethiopia" },
];

function buildAuthHeader(): string {
  const credentials = `${SIFALO_USERNAME}:${SIFALO_API_KEY}`;
  const encoded = Buffer.from(credentials).toString("base64");
  return `Basic ${encoded}`;
}

router.get("/payment/gateways", (_req, res) => {
  res.json({ gateways: SUPPORTED_GATEWAYS });
});

router.post("/payment/initiate", async (req, res) => {
  const parseResult = InitiatePaymentBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { account, gateway, amount, currency, orderId, productName, customerName } =
    parseResult.data;

  try {
    // Store order as pending first
    await db.insert(ordersTable).values({
      orderId,
      customerName,
      account,
      gateway,
      amount,
      currency,
      productName,
      status: "pending",
    });

    // Call Sifalo Pay API
    const sifaloPay = await fetch(SIFALO_API_URL, {
      method: "POST",
      headers: {
        Authorization: buildAuthHeader(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        account,
        gateway,
        amount,
        currency,
        order_id: orderId,
        merchant_display_name: productName,
        description: `Purchase of ${productName} – Order #${orderId}`,
      }),
    });

    const responseText = await sifaloPay.text();
    let gatewayData: Record<string, unknown> = {};

    try {
      gatewayData = JSON.parse(responseText);
    } catch {
      gatewayData = { raw: responseText };
    }

    req.log.info({ orderId, status: sifaloPay.status, gatewayData }, "Sifalo Pay response");

    // Determine success based on HTTP status and response body
    const httpOk = sifaloPay.ok;
    const statusField = gatewayData["status"] ?? gatewayData["Status"] ?? "";
    const isSuccess =
      httpOk &&
      (String(statusField).toLowerCase() === "success" ||
        String(statusField).toLowerCase() === "ok" ||
        String(statusField) === "200" ||
        (typeof statusField === "number" && statusField === 200) ||
        (httpOk && statusField === ""));

    const transactionId =
      (gatewayData["transaction_id"] as string | undefined) ??
      (gatewayData["txn_id"] as string | undefined) ??
      (gatewayData["id"] as string | undefined) ??
      null;

    const message =
      (gatewayData["message"] as string | undefined) ??
      (gatewayData["msg"] as string | undefined) ??
      (gatewayData["description"] as string | undefined) ??
      (isSuccess ? "Payment processed successfully" : "Payment failed");

    await db
      .update(ordersTable)
      .set({
        status: isSuccess ? "success" : "failed",
        transactionId: transactionId ?? undefined,
        gatewayResponse: responseText,
        updatedAt: new Date(),
      })
      .where(eq(ordersTable.orderId, orderId));

    res.json({
      success: isSuccess,
      orderId,
      message,
      transactionId,
      status: isSuccess ? "success" : "failed",
    });
  } catch (err) {
    req.log.error({ err, orderId }, "Payment initiation error");

    // Mark order as failed on unexpected errors
    try {
      await db
        .update(ordersTable)
        .set({ status: "failed", updatedAt: new Date() })
        .where(eq(ordersTable.orderId, orderId));
    } catch {
      // ignore update error
    }

    res.status(502).json({ error: "Payment gateway unreachable. Please try again." });
  }
});

router.get("/payment/status/:orderId", async (req, res) => {
  const { orderId } = req.params;
  const order = await db.query.ordersTable.findFirst({
    where: eq(ordersTable.orderId, orderId),
  });

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  res.json({
    orderId: order.orderId,
    status: order.status,
    paid: order.status === "success",
    transactionId: order.transactionId ?? null,
    productName: order.productName,
    customerName: order.customerName,
    amount: order.amount,
    currency: order.currency,
    createdAt: order.createdAt.toISOString(),
  });
});

export default router;
