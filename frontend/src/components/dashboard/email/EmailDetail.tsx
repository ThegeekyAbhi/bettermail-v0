import { ArrowLeft, Star, Reply, Forward, Trash2, Archive, MoreHorizontal, Clock, FileText, Sparkles } from 'lucide-react';
import { useEmail } from '@/hooks/use-emails';
import { ErrorFallback, LoadingIndicator } from './ErrorStates';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useState, useEffect } from 'react';
import { summarizeEmail } from '@/services/email.service';
import { useMutation } from '@tanstack/react-query';

interface EmailDetailProps {
    emailId: string;
    onBack: () => void;
}

export function EmailDetail({ emailId, onBack }: EmailDetailProps) {
    const { activeAccount } = useActiveAccount();
    const [activeTab, setActiveTab] = useState<'content' | 'summary'>('content');
    const [parsedContent, setParsedContent] = useState<string>('');
    const [isParsingContent, setIsParsingContent] = useState(false);
    const [emailSummary, setEmailSummary] = useState<string | null>(null);
    const [summaryError, setSummaryError] = useState<string | null>(null);

    const { data: email, isLoading, isError, error } = useEmail(
        emailId,
        activeAccount?.id?.toString() // Convert to string for API
    );

    const summaryMutation = useMutation({
        mutationFn: () => summarizeEmail(emailId),
        onSuccess: (data) => {
            console.log('Email summary:', data.summary);
            setEmailSummary(data.summary);
            setSummaryError(null);
        },
        onError: (error) => {
            console.error('Failed to summarize email:', error);
            setSummaryError('Failed to generate summary');
            setEmailSummary(null);
        }
    });

    // Reset summary state when email changes
    useEffect(() => {
        setEmailSummary(null);
        setSummaryError(null);
        // Reset the mutation state for the new email
        summaryMutation.reset();
    }, [emailId]);

    // Parse email content when email data is available
    useEffect(() => {
        if (email?.body) {
            setIsParsingContent(true);
            try {
                const content = parseEmailBody(email.body);
                setParsedContent(content);
                setIsParsingContent(false);
            } catch (error) {
                console.error('Error parsing email content:', error);
                setParsedContent(parseEmailBodyFallback(email.body));
                setIsParsingContent(false);
            }
        }
    }, [email?.body]);

    // Browser-compatible email parsing
    const parseEmailBody = (body: string | undefined): string => {
        if (!body) return '';

        try {
            // First, try to extract the boundary from Content-Type header
            const contentTypeMatch = body.match(/Content-Type:\s*multipart\/[^;]+;\s*boundary="?([^"\s]+)"?/i);
            const boundary = contentTypeMatch ? contentTypeMatch[1] : null;

            if (boundary) {
                // Handle multipart message
                return parseMultipartEmail(body, boundary);
            } else {
                // Handle single-part message
                return parseSinglePartEmail(body);
            }
        } catch (error) {
            console.error('Email parsing error:', error);
            return parseEmailBodyFallback(body);
        }
    };

    // Parse multipart email (e.g., with both HTML and plain text)
    const parseMultipartEmail = (body: string, boundary: string): string => {
        try {
            // Split by boundary
            const parts = body.split(`--${boundary}`);

            let htmlContent = '';
            let textContent = '';

            for (const part of parts) {
                if (part.includes('Content-Type: text/html')) {
                    htmlContent = extractContentFromPart(part, 'html');
                } else if (part.includes('Content-Type: text/plain')) {
                    textContent = extractContentFromPart(part, 'text');
                }
            }

            // Prefer HTML content if available
            if (htmlContent) {
                return formatHtmlContent(htmlContent);
            } else if (textContent) {
                return formatTextContent(textContent);
            }

            return '<div style="padding: 20px; text-align: center; opacity: 0.7;"><p>No readable content found in this email</p></div>';
        } catch (error) {
            console.error('Multipart parsing error:', error);
            return parseEmailBodyFallback(body);
        }
    };

    // Parse single-part email
    const parseSinglePartEmail = (body: string): string => {
        try {
            // Check if it's HTML content
            if (body.includes('Content-Type: text/html')) {
                const htmlContent = extractContentFromPart(body, 'html');
                return htmlContent ? formatHtmlContent(htmlContent) : parseEmailBodyFallback(body);
            }

            // Check if it's plain text content
            if (body.includes('Content-Type: text/plain')) {
                const textContent = extractContentFromPart(body, 'text');
                return textContent ? formatTextContent(textContent) : parseEmailBodyFallback(body);
            }

            // If no explicit content type, try to find HTML-like content
            const htmlMatch = body.match(/<[^>]+>/);
            if (htmlMatch) {
                // Looks like HTML, try to extract it
                const htmlContent = extractHtmlFromBody(body);
                return htmlContent ? formatHtmlContent(htmlContent) : parseEmailBodyFallback(body);
            }

            // Default to treating as plain text
            return formatTextContent(body);
        } catch (error) {
            console.error('Single-part parsing error:', error);
            return parseEmailBodyFallback(body);
        }
    };

    // Extract content from a MIME part
    const extractContentFromPart = (part: string, type: 'html' | 'text'): string => {
        try {
            // Find the content after headers (after double newline)
            const contentMatch = part.match(/\r?\n\r?\n(.*)$/s);
            if (!contentMatch) return '';

            let content = contentMatch[1].trim();

            // Handle quoted-printable encoding
            if (part.includes('Content-Transfer-Encoding: quoted-printable')) {
                content = decodeQuotedPrintable(content);
            }

            // Handle base64 encoding
            if (part.includes('Content-Transfer-Encoding: base64')) {
                try {
                    content = atob(content);
                } catch (e) {
                    console.error('Base64 decode error:', e);
                }
            }

            // Clean up boundary markers
            content = content.replace(/--[^-\r\n]*--\s*$/g, '').trim();

            return content;
        } catch (error) {
            console.error('Content extraction error:', error);
            return '';
        }
    };

    // Extract HTML content from email body (for emails without clear MIME structure)
    const extractHtmlFromBody = (body: string): string => {
        try {
            // Try to find HTML content between common email markers
            const htmlPatterns = [
                /<html[^>]*>(.*?)<\/html>/is,
                /<body[^>]*>(.*?)<\/body>/is,
                /(<[^>]+>.*?)/s
            ];

            for (const pattern of htmlPatterns) {
                const match = body.match(pattern);
                if (match) {
                    return match[1] || match[0];
                }
            }

            return '';
        } catch (error) {
            console.error('HTML extraction error:', error);
            return '';
        }
    };

    // Format HTML content with sanitization
    const formatHtmlContent = (html: string): string => {
        // Clean and sanitize HTML
        const cleanHtml = html
            .replace(/<script[^>]*>.*?<\/script>/gi, '') // Remove scripts
            .replace(/<style[^>]*>.*?<\/style>/gi, '') // Remove styles that might conflict
            .replace(/<link[^>]*>/gi, '') // Remove external links
            .replace(/on\w+="[^"]*"/gi, '') // Remove event handlers
            .replace(/on\w+='[^']*'/gi, '') // Remove event handlers (single quotes)
            .replace(/javascript:/gi, '') // Remove javascript: URLs
            .replace(/vbscript:/gi, '') // Remove vbscript: URLs
            .trim();

        // Wrap in responsive container
        return `
            <div style="
                font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; 
                line-height: 1.6; 
                color: inherit; 
                max-width: 100%; 
                word-wrap: break-word;
                font-size: 14px;
            ">
                ${cleanHtml}
            </div>
        `;
    };

    // Format plain text content
    const formatTextContent = (text: string): string => {
        const formattedText = text
            .replace(/\r\n/g, '\n') // Normalize line endings
            .replace(/\n{3,}/g, '\n\n') // Limit consecutive line breaks
            .replace(/\n/g, '<br>') // Convert line breaks to HTML
            .replace(/\s{2,}/g, ' ') // Normalize multiple spaces
            .trim();

        return `
            <div style="
                font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; 
                line-height: 1.6; 
                color: inherit; 
                white-space: pre-wrap;
                font-size: 14px;
            ">
                ${formattedText}
            </div>
        `;
    };

    // Fallback parsing for when the professional parser fails
    const parseEmailBodyFallback = (body: string): string => {
        try {
            // Try to find HTML content in the raw body
            const htmlMatch = body.match(/Content-Type: text\/html[^]*?Content-Transfer-Encoding: quoted-printable\s*\r?\n\r?\n([^]*?)(?=----|\r?\n--|\r?\n\r?\n|$)/i);

            if (htmlMatch && htmlMatch[1]) {
                const htmlContent = decodeQuotedPrintable(htmlMatch[1].trim());
                const cleanHtml = htmlContent
                    .replace(/<script[^>]*>.*?<\/script>/gi, '')
                    .replace(/<style[^>]*>.*?<\/style>/gi, '')
                    .replace(/<link[^>]*>/gi, '')
                    .replace(/on\w+="[^"]*"/gi, '')
                    .replace(/javascript:/gi, '');

                return `
                    <div style="
                        font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; 
                        line-height: 1.6; 
                        color: inherit; 
                        max-width: 100%; 
                        word-wrap: break-word;
                        font-size: 14px;
                    ">
                        ${cleanHtml}
                    </div>
                `;
            }

            // Try to find plain text content
            const textMatch = body.match(/Content-Type: text\/plain[^]*?Content-Transfer-Encoding: quoted-printable\s*\r?\n\r?\n([^]*?)(?=----|\r?\n--|\r?\n\r?\n|$)/i);

            if (textMatch && textMatch[1]) {
                const textContent = decodeQuotedPrintable(textMatch[1].trim());
                const formattedText = textContent
                    .replace(/\r\n/g, '\n')
                    .replace(/\n{3,}/g, '\n\n')
                    .replace(/\n/g, '<br>')
                    .replace(/\s{2,}/g, ' ');

                return `
                    <div style="
                        font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; 
                        line-height: 1.6; 
                        color: inherit; 
                        white-space: pre-wrap;
                        font-size: 14px;
                    ">
                        ${formattedText}
                    </div>
                `;
            }

            // Last resort: use bodyPlain if available
            if (email?.bodyPlain) {
                const formattedPlain = email.bodyPlain
                    .replace(/\r\n/g, '\n')
                    .replace(/\n{3,}/g, '\n\n')
                    .replace(/\n/g, '<br>')
                    .replace(/\s{2,}/g, ' ');

                return `
                    <div style="
                        font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; 
                        line-height: 1.6; 
                        color: inherit; 
                        white-space: pre-wrap;
                        font-size: 14px;
                    ">
                        ${formattedPlain}
                    </div>
                `;
            }

            // Final fallback
            return `
                <div style="
                    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; 
                    line-height: 1.6; 
                    color: inherit; 
                    font-size: 14px;
                    padding: 20px;
                    text-align: center;
                    opacity: 0.7;
                ">
                    <p>Email content could not be displayed</p>
                </div>
            `;
        } catch (error) {
            console.error('Fallback parsing error:', error);
            return `
                <div style="
                    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; 
                    line-height: 1.6; 
                    color: inherit; 
                    font-size: 14px;
                    padding: 20px;
                    text-align: center;
                    opacity: 0.7;
                ">
                    <p>Email content could not be displayed</p>
                </div>
            `;
        }
    };

    // Improved quoted-printable decoder
    const decodeQuotedPrintable = (text: string): string => {
        return text
            // Replace =XX with corresponding character
            .replace(/=([0-9A-F]{2})/gi, (match, hex) => String.fromCharCode(parseInt(hex, 16)))
            // Replace =\r\n or =\n (soft line breaks) with empty string
            .replace(/=\r?\n/g, '')
            // Handle remaining line breaks
            .replace(/\r?\n/g, '\n')
            // Clean up extra spaces but preserve intentional formatting
            .replace(/[ \t]+/g, ' ')
            .trim();
    };

    const handleSummarize = () => {
        setActiveTab('summary');
        if (!emailSummary && !summaryMutation.isPending && !summaryError) {
            summaryMutation.mutate();
        }
    };

    // Show loading state
    if (isLoading) {
        return <LoadingIndicator />;
    }

    // Show error state
    if (isError || !email) {
        return <ErrorFallback error={error as Error || new Error("Email not found")} />;
    }

    if (!activeAccount) {
        return <ErrorFallback error={new Error("No account selected")} />;
    }

    return (
        <div className="flex flex-col h-full bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
            <div className="p-4 border-b dark:border-zinc-800/50 border-slate-200/60 flex items-center justify-between backdrop-blur-sm">
                <button
                    onClick={onBack}
                    className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200"
                >
                    <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1">
                    <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200">
                        <Archive className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200">
                        <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200">
                        <MoreHorizontal className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="p-4 overflow-auto flex-grow">
                <div className="mb-6">
                    <h1 className="text-xl font-semibold dark:text-zinc-100 text-slate-900 mb-4 leading-tight">
                        {email.subject}
                    </h1>

                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br dark:from-zinc-700 dark:to-zinc-600 from-slate-300 to-slate-400 flex items-center justify-center mr-3 border dark:border-zinc-600/50 border-slate-400/50">
                                <span className="text-sm font-medium dark:text-zinc-100 text-slate-700">
                                    {email.fromName[0]?.charAt(0)?.toUpperCase() || '?'}
                                </span>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-medium dark:text-zinc-100 text-slate-900">
                                        {email.fromName[0] || 'Unknown'}
                                    </span>
                                    <span className="text-xs dark:text-zinc-500 dark:bg-zinc-800/50 text-slate-600 bg-slate-200/60 px-2 py-1 rounded-md">
                                        {email.fromAddress[0] || ''}
                                    </span>
                                </div>

                                <div className="text-xs dark:text-zinc-400 text-slate-600 flex items-center gap-3 mt-2">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        <span>{new Date(email.emailDate).toLocaleString()}</span>
                                    </div>
                                    <span>To: {email.toAddress?.join(', ') || ''}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <button className="p-2 dark:hover:bg-zinc-800/60 hover:bg-slate-100 rounded-lg transition-all duration-200">
                                <Star className="h-4 w-4 dark:text-zinc-500 dark:hover:text-zinc-400 text-slate-500 hover:text-slate-600" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex items-center gap-1 mb-4 dark:bg-zinc-900/30 bg-slate-100/60 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('content')}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'content'
                            ? 'dark:bg-zinc-800/60 dark:text-zinc-100 bg-white text-slate-900 shadow-sm'
                            : 'dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <FileText className="h-4 w-4" />
                        Content
                    </button>
                    <button
                        onClick={handleSummarize}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'summary'
                            ? 'dark:bg-zinc-800/60 dark:text-zinc-100 bg-white text-slate-900 shadow-sm'
                            : 'dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <Sparkles className="h-4 w-4" />
                        Summary
                        {summaryMutation.isPending && (
                            <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                        )}
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === 'content' ? (
                    <div className="prose prose-zinc dark:prose-invert max-w-none mb-6 text-sm dark:bg-zinc-900/30 bg-slate-100/40 p-4 rounded-lg border dark:border-zinc-800/50 border-slate-200/60">
                        {isParsingContent ? (
                            <div className="flex items-center justify-center py-8">
                                <div className="flex items-center gap-3 dark:text-zinc-400 text-slate-600">
                                    <FileText className="h-5 w-5 animate-pulse" />
                                    <span className="text-sm">Parsing email content...</span>
                                </div>
                            </div>
                        ) : (
                            <div
                                dangerouslySetInnerHTML={{ __html: parsedContent }}
                                className="email-content"
                                style={{
                                    maxWidth: '100%',
                                    overflowWrap: 'break-word',
                                    wordBreak: 'break-word'
                                }}
                            />
                        )}
                    </div>
                ) : (
                    <div className="dark:bg-zinc-900/30 bg-slate-100/40 p-4 rounded-lg border dark:border-zinc-800/50 border-slate-200/60 mb-6">
                        {summaryMutation.isPending ? (
                            <div className="flex items-center justify-center py-8">
                                <div className="flex items-center gap-3 dark:text-zinc-400 text-slate-600">
                                    <Sparkles className="h-5 w-5 animate-pulse" />
                                    <span className="text-sm">Generating summary...</span>
                                </div>
                            </div>
                        ) : emailSummary ? (
                            <div className="space-y-3">
                                <h3 className="font-medium dark:text-zinc-100 text-slate-900 flex items-center gap-2">
                                    <Sparkles className="h-4 w-4" />
                                    AI Summary
                                </h3>
                                <p className="text-sm dark:text-zinc-300 text-slate-700 leading-relaxed">
                                    {emailSummary}
                                </p>
                            </div>
                        ) : summaryError ? (
                            <div className="text-center py-8">
                                <p className="text-sm dark:text-zinc-400 text-slate-600 mb-2">
                                    {summaryError}
                                </p>
                                <button
                                    onClick={() => summaryMutation.mutate()}
                                    className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
                                >
                                    Try again
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <p className="text-sm dark:text-zinc-400 text-slate-600">
                                    Click to generate AI summary
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="p-4 border-t dark:border-zinc-800/50 border-slate-200/60 dark:bg-zinc-900/30 bg-slate-100/40">
                <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-lg">
                        <Reply className="h-4 w-4" />
                        <span>Reply</span>
                    </button>
                    <button className="px-4 py-2 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60 dark:text-zinc-300 bg-slate-200/60 hover:bg-slate-300/60 text-slate-700 rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium border dark:border-zinc-700/50 border-slate-300/50">
                        <Forward className="h-4 w-4" />
                        <span>Forward</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
