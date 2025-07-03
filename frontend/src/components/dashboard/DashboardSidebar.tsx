import { Link } from '@tanstack/react-router';
import {
    Inbox,
    Archive,
    Trash2,
    Star,
    Send,
    AlertTriangle,
    Tag,
    Settings,
    Mail,
    FileText,
} from 'lucide-react';

const sidebarLinks = [
    {
        label: 'Inbox',
        href: '/app/inbox',
        icon: <Inbox className="h-4 w-4" />,
    },
    {
        label: 'Starred',
        href: '/app/starred',
        icon: <Star className="h-4 w-4" />,
    },
    {
        label: 'Sent',
        href: '/app/sent',
        icon: <Send className="h-4 w-4" />,
    },
    {
        label: 'Drafts',
        href: '/app/drafts',
        icon: <FileText className="h-4 w-4" />,
    },
    {
        label: 'Archive',
        href: '/app/archive',
        icon: <Archive className="h-4 w-4" />,
    },
    {
        label: 'Spam',
        href: '/app/spam',
        icon: <AlertTriangle className="h-4 w-4" />,
    },
    {
        label: 'Trash',
        href: '/app/trash',
        icon: <Trash2 className="h-4 w-4" />,
    },
];

const labelLinks = [
    {
        label: 'Work',
        href: '/app/labels/work',
        color: 'bg-blue-500',
    },
    {
        label: 'Personal',
        href: '/app/labels/personal',
        color: 'bg-green-500',
    },
    {
        label: 'Finance',
        href: '/app/labels/finance',
        color: 'bg-yellow-500',
    },
];

import { AccountSwitcher } from './email/AccountSwitcher';

export function DashboardSidebar() {
    return (
        <div className="h-full w-full flex flex-col overflow-y-auto py-4">
            <div className="mb-4">
                <AccountSwitcher />
            </div>

            <div className="px-4 mb-6">
                <Link
                    to="/app/compose"
                    className="flex items-center justify-center gap-2 rounded-md bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm font-medium text-white w-full transition-colors"
                >
                    <Mail className="h-4 w-4" /> Compose
                </Link>
            </div>

            <div className="space-y-1 px-3">
                {sidebarLinks.map((link, index) => (
                    <Link
                        key={index}
                        to={link.href}
                        className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-md transition-colors"
                    >
                        {link.icon}
                        <span>{link.label}</span>
                    </Link>
                ))}
            </div>

            <div className="mt-6 px-3">
                <h3 className="px-3 mb-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Labels
                </h3>
                <div className="space-y-1">
                    {labelLinks.map((link, index) => (
                        <Link
                            key={index}
                            to={link.href}
                            className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-md transition-colors"
                        >
                            <span className={`h-2 w-2 rounded-full ${link.color}`}></span>
                            <span>{link.label}</span>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="mt-auto px-3">
                <Link
                    to="/app/settings"
                    className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-md transition-colors"
                >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                </Link>
            </div>
        </div>
    );
}
