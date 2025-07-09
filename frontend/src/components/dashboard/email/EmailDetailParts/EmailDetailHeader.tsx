import React from 'react';

interface EmailDetailHeaderProps {
  subject: string | undefined;
}

const EmailDetailHeader: React.FC<EmailDetailHeaderProps> = ({ subject }) => {
  return (
    <div className="p-4 border-b">
      <h1 className="text-2xl font-bold">{subject}</h1>
    </div>
  );
};

export default EmailDetailHeader;
