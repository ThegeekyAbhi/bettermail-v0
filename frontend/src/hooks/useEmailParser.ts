
import { useState, useEffect } from 'react';
import DOMPurify from 'dompurify';

// Function to determine if the content is HTML
const isHtml = (content: string): boolean => {
  const trimmedContent = content.trim().toLowerCase();
  return trimmedContent.startsWith('<!doctype html>') || trimmedContent.startsWith('<html>');
};

// Function to extract text from HTML
const extractTextFromHtml = (html: string): string => {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  // Attempt to find the body content, otherwise use the whole text
  const body = tempDiv.querySelector('body');
  return body ? body.innerText : tempDiv.innerText;
};

export const useEmailParser = (rawContent: string | undefined) => {
  const [parsedContent, setParsedContent] = useState<{
    html: string | null;
    text: string | null;
  }>({ html: null, text: null });

  useEffect(() => {
    if (!rawContent) {
      setParsedContent({ html: null, text: null });
      return;
    }

    if (isHtml(rawContent)) {
      const sanitizedHtml = DOMPurify.sanitize(rawContent);
      const textContent = extractTextFromHtml(sanitizedHtml);
      setParsedContent({ html: sanitizedHtml, text: textContent });
    } else {
      // It's plain text
      setParsedContent({ html: null, text: rawContent });
    }
  }, [rawContent]);

  return parsedContent;
};
