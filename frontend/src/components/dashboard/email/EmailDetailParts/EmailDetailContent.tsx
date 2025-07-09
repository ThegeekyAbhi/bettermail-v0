import React from 'react';
import DOMPurify from 'dompurify';

interface EmailDetailContentProps {
  html: string | null;
  text: string | null;
}

const EmailDetailContent: React.FC<EmailDetailContentProps> = ({
  html,
  text,
}) => {
  // Sanitize HTML content to prevent XSS attacks
  const sanitizedHtml = html ? DOMPurify.sanitize(html) : null;

  return (
    <div className="prose prose-sm dark:prose-invert max-w-none flex-grow overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-muted-foreground/50 scrollbar-track-transparent">
      {sanitizedHtml ? (
        <div
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
          className="email-content-body"
        />
      ) : (
        <pre className="whitespace-pre-wrap font-sans text-sm">
          {text || 'No content available.'}
        </pre>
      )}
    </div>
  );
};

export default EmailDetailContent;
