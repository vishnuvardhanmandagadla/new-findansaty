import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  type PressableProps,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { cn } from '@/lib/utils';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  textClassName?: string;
}

const variantStyles: Record<ButtonVariant, { container: string; text: string }> = {
  default: {
    container: 'bg-primary',
    text: 'text-white',
  },
  destructive: {
    container: 'bg-destructive',
    text: 'text-white',
  },
  outline: {
    container: 'bg-transparent border border-border',
    text: 'text-foreground',
  },
  secondary: {
    container: 'bg-secondary',
    text: 'text-secondary-foreground',
  },
  ghost: {
    container: 'bg-transparent',
    text: 'text-foreground',
  },
  link: {
    container: 'bg-transparent',
    text: 'text-primary underline',
  },
};

const sizeStyles: Record<ButtonSize, { container: string; text: string }> = {
  default: {
    container: 'h-12 px-5 rounded-xl',
    text: 'text-base',
  },
  sm: {
    container: 'h-9 px-3 rounded-lg',
    text: 'text-sm',
  },
  lg: {
    container: 'h-14 px-8 rounded-xl',
    text: 'text-lg',
  },
  icon: {
    container: 'h-10 w-10 rounded-full',
    text: 'text-base',
  },
};

export function Button({
  variant = 'default',
  size = 'default',
  children,
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  textClassName,
  disabled,
  ...props
}: ButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 10, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 400 });
  };

  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  return (
    <AnimatedPressable
      style={animatedStyle}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || isLoading}
      className={cn(
        'flex-row items-center justify-center',
        variantStyle.container,
        sizeStyle.container,
        disabled && 'opacity-50',
        className
      )}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'default' || variant === 'destructive' ? '#FFFFFF' : '#E86A33'}
        />
      ) : (
        <>
          {leftIcon && <>{leftIcon}</>}
          {typeof children === 'string' ? (
            <Text
              className={cn(
                'font-medium',
                variantStyle.text,
                sizeStyle.text,
                leftIcon && 'ml-2',
                rightIcon && 'mr-2',
                textClassName
              )}
            >
              {children}
            </Text>
          ) : (
            children
          )}
          {rightIcon && <>{rightIcon}</>}
        </>
      )}
    </AnimatedPressable>
  );
}
