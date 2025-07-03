import { useState } from 'react';
import { X } from 'lucide-react';
import { useAddImapAccount } from '@/hooks/use-imap-accounts';

interface AddAccountModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AddAccountModal({ isOpen, onClose }: AddAccountModalProps) {
    const [formData, setFormData] = useState({
        account_mail: '',
        account_pass: '',
        imap_host: '',
        user_port: 993,
        tls: true,
    });

    const [error, setError] = useState<string | null>(null);
    const addAccountMutation = useAddImapAccount();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            await addAccountMutation.mutateAsync(formData);
            onClose();
        } catch (err: any) {
            setError(err.message || 'Failed to add account');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-slate-900 w-full max-w-md rounded-lg shadow-xl overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-slate-800">
                    <h2 className="text-lg font-medium text-white">Add Email Account</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4">
                    {error && (
                        <div className="mb-4 p-3 bg-red-900/50 border border-red-700 rounded-md text-red-200 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="account_mail" className="block text-sm font-medium text-slate-300 mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="account_mail"
                                name="account_mail"
                                value={formData.account_mail}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="your.email@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="account_pass" className="block text-sm font-medium text-slate-300 mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                id="account_pass"
                                name="account_pass"
                                value={formData.account_pass}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="Your password"
                            />
                        </div>

                        <div>
                            <label htmlFor="imap_host" className="block text-sm font-medium text-slate-300 mb-1">
                                IMAP Server
                            </label>
                            <input
                                type="text"
                                id="imap_host"
                                name="imap_host"
                                value={formData.imap_host}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="imap.example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="user_port" className="block text-sm font-medium text-slate-300 mb-1">
                                Port
                            </label>
                            <input
                                type="number"
                                id="user_port"
                                name="user_port"
                                value={formData.user_port}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="993"
                            />
                        </div>

                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="tls"
                                name="tls"
                                checked={formData.tls}
                                onChange={handleChange}
                                className="h-4 w-4 rounded border-slate-700 text-blue-600 focus:ring-blue-600"
                            />
                            <label htmlFor="tls" className="ml-2 block text-sm text-slate-300">
                                Use TLS
                            </label>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm text-slate-300 hover:text-white mr-2"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={addAccountMutation.isPending}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-70 text-sm font-medium"
                        >
                            {addAccountMutation.isPending ? 'Adding...' : 'Add Account'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
