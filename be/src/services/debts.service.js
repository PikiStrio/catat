import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { debtsTable } from '../db/schema.js';

export async function createDebt(data) {
  const [newDebt] = await db
    .insert(debtsTable)
    .values({
      personName: data.personName,
      amount: data.amount,
      description: data.description,
      type: data.type,
    })
    .returning();

  return newDebt;
}

export async function getAllDebts() {
  const debts = await db
    .select()
    .from(debtsTable);

  return debts;
}

export async function getDebtById(id) {
  const [debt] = await db
    .select()
    .from(debtsTable)
    .where(eq(debtsTable.id, id));

  return debt;
}

export async function updateDebt(id, data) {
  const [updatedDebt] = await db
    .update(debtsTable)
    .set({
      personName: data.personName,
      amount: data.amount,
      description: data.description,
      type: data.type,
      status: data.status,
    })
    .where(eq(debtsTable.id, id))
    .returning();

  return updatedDebt;
}

export async function deleteDebt(id) {
  const [deletedDebt] = await db
    .delete(debtsTable)
    .where(eq(debtsTable.id, id))
    .returning();

  return deletedDebt;
}