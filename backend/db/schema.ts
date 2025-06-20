import { boolean, integer, pgTable, varchar, index } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    password: varchar({ length: 255 }).notNull(),
}, (table) => ({
    emailIdx: index("email_idx").on(table.email),
}));

export const imapAccounts = pgTable("imapAccounts", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    user_id: integer().notNull().references(() => usersTable.id),
    account_mail: varchar({ length: 255 }).notNull(),
    account_pass: varchar({ length: 255 }).notNull(),
    imap_host: varchar({ length: 255 }).notNull(),
    user_port: integer().notNull(),
    tls: boolean().notNull()
}, (table) => ({
    userIdIdx: index("user_id_idx").on(table.user_id),
}))