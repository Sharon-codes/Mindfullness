import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AICompanionButton = ({ onChatOpen }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-popover text-popover-foreground text-sm rounded-soft shadow-soft-2 whitespace-nowrap">
          <div className="flex items-center space-x-2">
            <Icon name="MessageCircle" size={14} color="currentColor" />
            <span className="font-caption">Chat with AI Companion</span>
          </div>
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover"></div>
        </div>
      )}

      {/* Main Button */}
      <div
        className="relative"
        onMouseEnter={() => {
          setIsHovered(true);
          setShowTooltip(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setShowTooltip(false);
        }}
      >
        <Button
          variant="default"
          size="icon"
          onClick={onChatOpen}
          className={`w-16 h-16 rounded-full shadow-soft-3 breathing-animation transition-all duration-300 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          iconName="MessageCircle"
          iconSize={24}
          aria-label="Open AI Companion chat"
        />

        {/* Pulse Animation Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-20"></div>
        
        {/* Status Indicator */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-white flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
      </div>

      {/* Background Glow Effect */}
      <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl scale-150 -z-10 opacity-50"></div>
    </div>
  );
};

export default AICompanionButton;