import { usersTable, imapAccounts } from './db/schema';

// @ts-ignore
export type User = typeof usersTable.e$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;

export type ImapAccount = typeof imapAccounts.e$inferSelect;
export type NewImapAccount = typeof imapAccounts.$inferInsert;
