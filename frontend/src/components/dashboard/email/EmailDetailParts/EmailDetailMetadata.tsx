import React from 'react';

interface EmailDetailMetadataProps {
  from: string | undefined;
  to: string | undefined;
  date: string | undefined;
  fromAddress: string | undefined;
}

const EmailDetailMetadata: React.FC<EmailDetailMetadataProps> = ({
  from,
  to,
  date,
  fromAddress,
}) => {
  return (
    <div className="p-4 border-b">
      <div className="flex justify-between">
        <div>
          <p className="text-sm font-semibold">{from}</p>
          <p className="text-xs text-gray-500">from : {fromAddress}</p>
          <p className="text-xs text-gray-500">to : {to}</p>
        </div>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
    </div>
  );
};

export default EmailDetailMetadata;
