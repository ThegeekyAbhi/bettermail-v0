import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { IMAPAccount } from '@/types/email.types';

interface ActiveAccountContextType {
    activeAccount: IMAPAccount | null;
    setActiveAccount: (account: IMAPAccount | null) => void;
}

const ActiveAccountContext = createContext<ActiveAccountContextType | undefined>(undefined);

export function ActiveAccountProvider({ children }: { children: ReactNode }) {
    const [activeAccount, setActiveAccount] = useState<IMAPAccount | null>(null);

    return (
        <ActiveAccountContext.Provider value={{ activeAccount, setActiveAccount }}>
            {children}
        </ActiveAccountContext.Provider>
    );
}

export const useActiveAccount = () => {
    const context = useContext(ActiveAccountContext);

    if (context === undefined) {
        throw new Error('useActiveAccount must be used within a ActiveAccountProvider');
    }

    return context;
};
