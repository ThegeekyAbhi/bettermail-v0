import { boolean, integer, pgTable, varchar, index, text, timestamp } from "drizzle-orm/pg-core";



export const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    password: text('password'), // Now optional
    provider: varchar({ length: 50 }).default('local'),
    avatar: text('avatar').default(''), // Optional avatar field
    googleAccessToken: text('google_access_token').default(''),
    googleRefreshToken: text('google_refresh_token').default(''), // Optional field for Google OAuth
    created_at: timestamp("created_at").notNull().defaultNow(),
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
    tls: boolean().notNull(),
    // provider: varchar({ length: 50 }).default('local'),
    // oauth_access_token: text('oauth_access_token').default(''),
    // oauth_refresh_token: text('oauth_refresh_token').default(''),
    // created_at: timestamp("created_at").notNull().defaultNow(),
}, (table) => ({
    userIdIdx: index("user_id_idx").on(table.user_id),
}));
export const slackAccounts = pgTable("slackAccounts", {
    user_id: integer().notNull().references(() => usersTable.id),
    slack_team_id: varchar({ length: 255 }).notNull(),
    slack_team_name: varchar({ length: 255 }).notNull(),
    slack_bot_user_id: varchar({ length: 255 }).notNull(),
    slack_user_id: varchar({ length: 255 }).notNull(), // <-- new column for authed_user.id
    slack_access_token: text().notNull(),
    created_at: timestamp("created_at").notNull().defaultNow(),
}, (table) => ({
    pk: {
        columns: [table.user_id, table.slack_team_id],
        primaryKey: true,
    },
    userIdIdx: index("slack_user_id_idx").on(table.user_id),
    teamIdIdx: index("slack_team_id_idx").on(table.slack_team_id),
}));