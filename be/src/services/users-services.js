import bcrypt from 'bcrypt';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { usersTable } from '../db/schema.js';

const SALT_ROUNDS = 10;
const PG_UNIQUE_VIOLATION = '23505';

export class EmailAlreadyRegisteredError extends Error {
  constructor() {
    super('Email sudah terdaftar');
    this.name = 'EmailAlreadyRegisteredError';
  }
}

export async function registerUser({ name, email, password }) {
  const existing = await db
    .select({ id: usersTable.id })
    .from(usersTable)
    .where(eq(usersTable.email, email))
    .limit(1);

  if (existing.length > 0) {
    throw new EmailAlreadyRegisteredError();
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    await db.insert(usersTable).values({ name, email, password: hashedPassword });
  } catch (err) {
    const code = err.cause?.code ?? err.code;
    if (code === PG_UNIQUE_VIOLATION) {
      throw new EmailAlreadyRegisteredError();
    }
    throw err;
  }
}
