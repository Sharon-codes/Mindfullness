import React from 'react';
import Icon from '../../../components/AppIcon';
import ThreadCard from './ThreadCard';

const ThreadList = ({ 
  threads, 
  loading, 
  onThreadClick, 
  onUpvote, 
  onReport,
  searchQuery,
  selectedTopic 
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)]?.map((_, index) => (
          <div key={index} className="conversation-card">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 skeleton rounded-gentle"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 skeleton rounded w-3/4"></div>
                <div className="h-3 skeleton rounded w-1/2"></div>
                <div className="h-3 skeleton rounded w-full"></div>
                <div className="h-3 skeleton rounded w-2/3"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (threads?.length === 0) {
    const isFiltered = searchQuery || selectedTopic !== 'all';
    
    return (
      <div className="text-center py-12">
        <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mx-auto mb-4">
          <Icon 
            name={isFiltered ? "Search" : "MessageCircle"} 
            size={24} 
            color="var(--color-muted-foreground)" 
          />
        </div>
        <h3 className="font-heading font-medium text-lg text-foreground mb-2">
          {isFiltered ? 'No discussions found' : 'No discussions yet'}
        </h3>
        <p className="text-muted-foreground font-caption max-w-md mx-auto mb-4">
          {isFiltered 
            ? 'Try different keywords or topics.' :'Start the first conversation and set the tone for support.'
          }
        </p>
      </div>
    );
  }

  // Group threads by pinned status
  const pinnedThreads = threads?.filter(thread => thread?.isPinned);
  const regularThreads = threads?.filter(thread => !thread?.isPinned);

  return (
    <div className="space-y-4">
      {/* Pinned Threads */}
      {pinnedThreads?.length > 0 && (
        <div className="space-y-4">
          {pinnedThreads?.map(thread => (
            <ThreadCard
              key={thread?.id}
              thread={thread}
              onThreadClick={onThreadClick}
              onUpvote={onUpvote}
              onReport={onReport}
            />
          ))}
          {regularThreads?.length > 0 && (
            <div className="border-t border-border pt-4">
              <div className="flex items-center space-x-2 mb-4">
                <Icon name="MessageCircle" size={16} color="var(--color-muted-foreground)" />
                <span className="text-sm text-muted-foreground font-caption">
                  Recent Discussions
                </span>
              </div>
            </div>
          )}
        </div>
      )}
      {/* Regular Threads */}
      {regularThreads?.map(thread => (
        <ThreadCard
          key={thread?.id}
          thread={thread}
          onThreadClick={onThreadClick}
          onUpvote={onUpvote}
          onReport={onReport}
        />
      ))}
    </div>
  );
};

export default ThreadList;