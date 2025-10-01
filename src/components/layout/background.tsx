import React from 'react';

const Background = () => {
  return (
    <div className="fixed inset-0 z-[-1] h-full w-full">
      <div className="relative h-full w-full bg-background">
        <div className="absolute inset-0 h-full w-full bg-grid" />
      </div>
    </div>
  );
};

export default Background;

