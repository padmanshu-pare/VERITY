import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = true,
  ...props
}) => {
  const hoverStyles = hoverable
    ? 'hover:border-[#183B4E]/30 hover:shadow-[0_16px_34px_rgba(24,59,78,0.11)] transition-all duration-200'
    : '';

  return (
    <div
      className={`premium-surface bg-surface border border-border rounded-2xl shadow-[0_8px_24px_rgba(24,59,78,0.08)] p-[30px] ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
