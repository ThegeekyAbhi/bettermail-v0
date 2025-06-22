import { usersTable, imapAccounts } from './db/schema';

export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;

export type ImapAccount = typeof imapAccounts.$inferSelect;
export type NewImapAccount = typeof imapAccounts.$inferInsert;
