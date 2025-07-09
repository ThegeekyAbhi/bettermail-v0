import React from 'react';
import { Button } from '@/components/ui/button';
import { Reply, Forward } from 'lucide-react';

interface EmailDetailActionsProps {
  onReply?: () => void;
  onForward?: () => void;
}

const EmailDetailActions: React.FC<EmailDetailActionsProps> = ({
  onReply,
  onForward,
}) => {
  return (
    <div className="p-4 border-t flex gap-2">
      <Button
        variant="outline"
        onClick={onReply}
        className="flex items-center gap-2"
      >
        <Reply className="h-4 w-4" />
        Reply
      </Button>
      <Button
        variant="outline"
        onClick={onForward}
        className="flex items-center gap-2"
      >
        <Forward className="h-4 w-4" />
        Forward
      </Button>
    </div>
  );
};

export default EmailDetailActions;
