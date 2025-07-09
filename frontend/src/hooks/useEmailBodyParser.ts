import { useState, useEffect } from 'react';
import DOMPurify from 'dompurify';

// Improved quoted-printable decoder
const decodeQuotedPrintable = (text: string): string => {
  return (
    text
      // Replace =XX with corresponding character
      .replace(/=([0-9A-F]{2})/gi, (_match, hex) =>
        String.fromCharCode(parseInt(hex, 16))
      )
      // Replace =\r\n or =\n (soft line breaks) with empty string
      .replace(/=\r?\n/g, '')
  );
};

// Extracts content from a MIME part
const extractContentFromPart = (part: string): string => {
  const contentMatch = part.match(/\r?\n\r?\n(.*)$/s);
  if (!contentMatch) return '';

  let content = contentMatch[1].trim();

  if (part.includes('Content-Transfer-Encoding: quoted-printable')) {
    content = decodeQuotedPrintable(content);
  }

  if (part.includes('Content-Transfer-Encoding: base64')) {
    try {
      content = atob(content);
    } catch (e) {
      console.error('Base64 decode error:', e);
    }
  }

  return content.replace(/--[^-\r\n]*--\s*$/g, '').trim();
};

export const useEmailBodyParser = (rawBody: string | undefined) => {
  const [parsedBody, setParsedBody] = useState<{ html: string | null; text: string | null }>({ html: null, text: null });

  useEffect(() => {
    if (!rawBody) {
      setParsedBody({ html: null, text: null });
      return;
    }

    try {
      const contentTypeMatch = rawBody.match(/Content-Type:\s*multipart\/[^;]+;\s*boundary="?([^"\s]+)"?/i);
      const boundary = contentTypeMatch ? contentTypeMatch[1] : null;

      if (boundary) {
        // Multipart message
        const parts = rawBody.split(`--${boundary}`);
        let htmlContent = '';
        let textContent = '';

        for (const part of parts) {
          if (part.includes('Content-Type: text/html')) {
            htmlContent = extractContentFromPart(part);
          } else if (part.includes('Content-Type: text/plain')) {
            textContent = extractContentFromPart(part);
          }
        }
        setParsedBody({ html: htmlContent || null, text: textContent || null });

      } else {
        // Single part message
        let htmlContent: string | null = null;
        let textContent: string | null = null;

        if (rawBody.includes('Content-Type: text/html')) {
          htmlContent = extractContentFromPart(rawBody);
        } else if (rawBody.includes('Content-Type: text/plain')) {
          textContent = extractContentFromPart(rawBody);
        } else {
          // No content type, guess based on content
          if (/<[a-z][\s\S]*>/i.test(rawBody)) {
             htmlContent = rawBody;
          } else {
             textContent = rawBody;
          }
        }
        setParsedBody({ html: htmlContent, text: textContent });
      }
    } catch (error) {
      console.error('Failed to parse email body:', error);
      // Fallback to show raw content as text
      setParsedBody({ html: null, text: rawBody });
    }

  }, [rawBody]);

  return parsedBody;
};
