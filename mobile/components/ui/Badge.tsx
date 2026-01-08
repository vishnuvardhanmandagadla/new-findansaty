import React from 'react';
import { View, Text, type ViewProps } from 'react-native';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'male' | 'female' | 'coed';

interface BadgeProps extends Omit<ViewProps, 'children'> {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  textClassName?: string;
  icon?: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, { container: string; text: string }> = {
  default: {
    container: 'bg-primary',
    text: 'text-white',
  },
  secondary: {
    container: 'bg-secondary',
    text: 'text-secondary-foreground',
  },
  destructive: {
    container: 'bg-destructive',
    text: 'text-white',
  },
  outline: {
    container: 'bg-transparent border border-border',
    text: 'text-foreground',
  },
  success: {
    container: 'bg-accent',
    text: 'text-white',
  },
  // Gender-specific variants
  male: {
    container: 'bg-blue-100 border border-blue-200',
    text: 'text-blue-700',
  },
  female: {
    container: 'bg-pink-100 border border-pink-200',
    text: 'text-pink-700',
  },
  coed: {
    container: 'bg-purple-100 border border-purple-200',
    text: 'text-purple-700',
  },
};

export function Badge({
  children,
  variant = 'default',
  className,
  textClassName,
  icon,
  ...props
}: BadgeProps) {
  const styles = variantStyles[variant];

  // Check if children is a React element (like a custom component)
  const isReactElement = React.isValidElement(children);

  return (
    <View
      className={cn(
        'flex-row items-center px-2.5 py-1 rounded-full',
        styles.container,
        className
      )}
      {...props}
    >
      {icon && <View className="mr-1">{icon}</View>}
      {isReactElement ? (
        children
      ) : (
        <Text
          className={cn(
            'text-xs font-medium',
            styles.text,
            textClassName
          )}
        >
          {children}
        </Text>
      )}
    </View>
  );
}

// Helper function to get badge variant from gender preference
export function getGenderBadgeVariant(gender: 'male' | 'female' | 'any'): BadgeVariant {
  switch (gender) {
    case 'male':
      return 'male';
    case 'female':
      return 'female';
    case 'any':
      return 'coed';
  }
}

// Helper function to get gender label
export function getGenderLabel(gender: 'male' | 'female' | 'any'): string {
  switch (gender) {
    case 'male':
      return 'Men Only';
    case 'female':
      return 'Women Only';
    case 'any':
      return 'Co-ed';
  }
}
