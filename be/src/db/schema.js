import { integer, pgTable, varchar, timestamp } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(),
});

export const debtsTable = pgTable('debts', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  personName: varchar({ length: 255 }).notNull(),
  amount: integer().notNull(),
  description: varchar({ length: 255 }),
  type: varchar({ length: 20 }).notNull(),
  status: varchar({ length: 20 }).notNull().default('unpaid'),
  createdAt: timestamp().defaultNow().notNull(),
});