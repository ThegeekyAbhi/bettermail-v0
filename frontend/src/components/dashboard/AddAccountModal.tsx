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
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden border border-zinc-700/50">
                <div className="flex items-center justify-between p-6 border-b border-zinc-700/50">
                    <h2 className="text-lg font-semibold text-zinc-100">Add Email Account</h2>
                    <button
                        onClick={onClose}
                        className="text-zinc-400 hover:text-zinc-200 transition-colors duration-200 p-1 rounded-lg hover:bg-zinc-800/60"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    {error && (
                        <div className="mb-4 p-3 bg-red-900/30 border border-red-700/50 rounded-lg text-red-200 text-sm backdrop-blur-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="account_mail" className="block text-sm font-medium text-zinc-300 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="account_mail"
                                name="account_mail"
                                value={formData.account_mail}
                                onChange={handleChange}
                                required
                                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-lg py-2.5 px-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
                                placeholder="your.email@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="account_pass" className="block text-sm font-medium text-zinc-300 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                id="account_pass"
                                name="account_pass"
                                value={formData.account_pass}
                                onChange={handleChange}
                                required
                                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-lg py-2.5 px-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
                                placeholder="Your password"
                            />
                        </div>

                        <div>
                            <label htmlFor="imap_host" className="block text-sm font-medium text-zinc-300 mb-2">
                                IMAP Server
                            </label>
                            <input
                                type="text"
                                id="imap_host"
                                name="imap_host"
                                value={formData.imap_host}
                                onChange={handleChange}
                                required
                                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-lg py-2.5 px-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
                                placeholder="imap.example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="user_port" className="block text-sm font-medium text-zinc-300 mb-2">
                                Port
                            </label>
                            <input
                                type="number"
                                id="user_port"
                                name="user_port"
                                value={formData.user_port}
                                onChange={handleChange}
                                required
                                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-lg py-2.5 px-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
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
                                className="h-4 w-4 rounded border-zinc-700/50 text-blue-600 focus:ring-blue-600 bg-zinc-800/50"
                            />
                            <label htmlFor="tls" className="ml-2 block text-sm text-zinc-300">
                                Use TLS
                            </label>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={addAccountMutation.isPending}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg disabled:opacity-70 text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            {addAccountMutation.isPending ? 'Adding...' : 'Add Account'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
