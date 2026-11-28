import { MessageCircleMoreIcon } from "@ui/animated/message-circle-more";
import { Button } from "@ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/tooltip";

export const ToCommentButton = ({ className }: { className?: string }) => {
  const jumpToComments = () => {
    // 捲動交由錨點留白設定處理，手機與桌面共用同一個可操作按鈕。
    document.getElementById("comment-sep")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          id="to-comment-button"
          aria-label="Jump to comments"
          variant="outline"
          className={`size-11 backdrop-blur-md ${className ?? ""}`}
          onClick={jumpToComments}
        >
          <MessageCircleMoreIcon size={20} className="text-white" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="left">
        <p>前往留言區</p>
      </TooltipContent>
    </Tooltip>
  );
};
