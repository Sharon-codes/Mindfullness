import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ThreadCard = ({ thread, onThreadClick, onUpvote, onReport }) => {
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');

  const getTopicColor = (topic) => {
    const colors = {
      'academic-stress': 'bg-warning/10 text-warning',
      'relationships': 'bg-accent/10 text-accent',
      'anxiety': 'bg-error/10 text-error',
      'depression': 'bg-primary/10 text-primary',
      'sleep': 'bg-secondary/10 text-secondary',
      'social': 'bg-success/10 text-success',
      'family': 'bg-muted text-muted-foreground',
      'career': 'bg-warning/10 text-warning',
      'general': 'bg-primary/10 text-primary'
    };
    return colors?.[thread?.topic] || 'bg-muted text-muted-foreground';
  };

  const getTopicIcon = (topic) => {
    const icons = {
      'academic-stress': 'BookOpen',
      'relationships': 'Heart',
      'anxiety': 'Zap',
      'depression': 'Cloud',
      'sleep': 'Moon',
      'social': 'Users',
      'family': 'Home',
      'career': 'Briefcase',
      'general': 'MessageCircle'
    };
    return icons?.[topic] || 'MessageCircle';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const handleReport = () => {
    if (reportReason?.trim()) {
      onReport(thread?.id, reportReason);
      setShowReportModal(false);
      setReportReason('');
    }
  };

  const reportReasons = [
    'Inappropriate content',
    'Spam or promotional',
    'Harmful advice',
    'Personal information shared',
    'Harassment or bullying',
    'Crisis situation needs attention',
    'Other'
  ];

  return (
    <>
      <div className="conversation-card cursor-pointer transition-gentle hover:shadow-soft-2">
        <div className="flex items-start space-x-4">
          {/* Topic Icon */}
          <div className={`flex items-center justify-center w-10 h-10 rounded-gentle flex-shrink-0 ${getTopicColor(thread?.topic)}`}>
            <Icon name={getTopicIcon(thread?.topic)} size={18} color="currentColor" />
          </div>

          {/* Thread Content */}
          <div className="flex-1 min-w-0" onClick={() => onThreadClick(thread?.id)}>
            {/* Header */}
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-medium text-sm text-foreground">
                {thread?.author}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground font-caption">
                {formatTimeAgo(thread?.createdAt)}
              </span>
              {thread?.isPinned && (
                <>
                  <span className="text-xs text-muted-foreground">•</span>
                  <div className="flex items-center space-x-1">
                    <Icon name="Pin" size={12} color="var(--color-primary)" />
                    <span className="text-xs text-primary font-caption">Pinned</span>
                  </div>
                </>
              )}
            </div>

            {/* Title */}
            <h3 className="font-medium text-foreground mb-2 line-clamp-2">
              {thread?.title}
            </h3>

            {/* Preview */}
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2 font-caption">
              {thread?.preview}
            </p>

            {/* Stats */}
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="MessageCircle" size={14} color="currentColor" />
                <span>{thread?.replyCount} replies</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="ThumbsUp" size={14} color="currentColor" />
                <span>{thread?.upvotes} helpful</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Eye" size={14} color="currentColor" />
                <span>{thread?.views} views</span>
              </div>
              {thread?.lastReply && (
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} color="currentColor" />
                  <span>Last reply {formatTimeAgo(thread?.lastReply)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-1 flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e?.stopPropagation();
                onUpvote(thread?.id);
              }}
              className={`touch-target ${thread?.isUpvoted ? 'text-primary' : 'text-muted-foreground'}`}
              iconName="ThumbsUp"
              iconSize={16}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e?.stopPropagation();
                setShowReportModal(true);
              }}
              className="touch-target text-muted-foreground hover:text-error"
              iconName="Flag"
              iconSize={16}
            />
          </div>
        </div>

        {/* Tags */}
        {thread?.tags && thread?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-border">
            {thread?.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-minimal font-caption"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-modal bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-gentle max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg text-foreground">
                Report Discussion
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowReportModal(false)}
                iconName="X"
                iconSize={20}
              />
            </div>

            <p className="text-sm text-muted-foreground mb-4 font-caption">
              Help us maintain a safe community by reporting inappropriate content.
            </p>

            <div className="space-y-3 mb-6">
              {reportReasons?.map((reason, index) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="reportReason"
                    value={reason}
                    checked={reportReason === reason}
                    onChange={(e) => setReportReason(e?.target?.value)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="text-sm text-foreground">{reason}</span>
                </label>
              ))}
            </div>

            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowReportModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleReport}
                disabled={!reportReason}
                className="flex-1"
              >
                Report
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ThreadCard;