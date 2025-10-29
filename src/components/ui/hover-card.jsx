import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

export const HoverCard = ({ children, openDelay = 200, closeDelay = 200 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsOpen(true), openDelay);
  };

  const handleMouseLeave = () => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsOpen(false), closeDelay);
  };

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const trigger = React.Children.map(children, child => 
    child.type === HoverCardTrigger 
      ? React.cloneElement(child, { onMouseEnter: handleMouseEnter, onMouseLeave: handleMouseLeave })
      : child
  );

  const content = React.Children.map(children, child => 
    child.type === HoverCardContent 
      ? React.cloneElement(child, { isOpen, onMouseEnter: handleMouseEnter, onMouseLeave: handleMouseLeave })
      : null
  ).filter(Boolean);

  return (
    <div className="relative">
      {trigger}
      {content}
    </div>
  );
};

export const HoverCardTrigger = ({ children, asChild = false, onMouseEnter, onMouseLeave, ...props }) => {
  if (asChild) {
    return React.cloneElement(React.Children.only(children), {
      onMouseEnter,
      onMouseLeave,
      ...props
    });
  }

  return (
    <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} {...props}>
      {children}
    </div>
  );
};

export const HoverCardContent = ({ children, isOpen, onMouseEnter, onMouseLeave, className = '' }) => {
  if (!isOpen) return null;

  return createPortal(
    <div 
      className={`absolute z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none animate-in zoom-in-95 ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    >
      {children}
    </div>,
    document.body
  );
};