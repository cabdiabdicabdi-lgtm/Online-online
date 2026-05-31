import { pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "success",
  "failed",
]);

export const ordersTable = pgTable("orders", {
  orderId: text("order_id").primaryKey(),
  customerName: text("customer_name").notNull(),
  account: text("account").notNull(),
  gateway: text("gateway").notNull(),
  amount: text("amount").notNull(),
  currency: text("currency").notNull().default("USD"),
  productName: text("product_name").notNull(),
  status: paymentStatusEnum("status").notNull().default("pending"),
  transactionId: text("transaction_id"),
  gatewayResponse: text("gateway_response"),
  downloadToken: text("download_token"),
  downloadTokenExpiresAt: timestamp("download_token_expires_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertOrderSchema = createInsertSchema(ordersTable).omit({
  createdAt: true,
  updatedAt: true,
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof ordersTable.$inferSelect;
