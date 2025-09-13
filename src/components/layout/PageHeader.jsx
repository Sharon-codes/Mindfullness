import React from 'react';

const PageHeader = ({ title, description, actions = null }) => {
  return (
    <div className="mb-8 pb-6 border-b border-border">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-3xl text-foreground mb-2">{title}</h1>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
        {actions}
      </div>
    </div>
  );
};

export default PageHeader;


