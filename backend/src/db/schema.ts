import { boolean, integer, pgTable, varchar, index, text } from "drizzle-orm/pg-core";



export const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    password: text('password').notNull(),
}, (table) => ({
    emailIdx: index("email_idx").on(table.email),
}));

export const imapAccounts = pgTable("imapAccounts", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    user_id: integer().notNull().references(() => usersTable.id),
    account_mail: varchar({ length: 255 }).notNull(),
    account_pass: text('account_pass').notNull(),
    imap_host: varchar({ length: 255 }).notNull(),
    user_port: integer().notNull(),
    tls: boolean().notNull()
}, (table) => ({
    userIdIdx: index("user_id_idx").on(table.user_id),
}));

export const userWebhooks = pgTable("userWebhooks", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    user_id: integer().notNull().references(() => usersTable.id),
    webhook_url: text().notNull(),
}, (table) => ({
    userIdIdx: index("webhook_user_id_idx").on(table.user_id),
}));