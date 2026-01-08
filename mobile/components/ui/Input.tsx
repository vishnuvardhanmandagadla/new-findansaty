import React, { forwardRef, useState } from 'react';
import {
  View,
  TextInput,
  Text,
  Pressable,
  type TextInputProps,
} from 'react-native';
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react-native';
import { colors } from '@/theme/colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  inputClassName?: string;
  isPassword?: boolean;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      containerClassName,
      inputClassName,
      isPassword,
      secureTextEntry,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const isSecure = isPassword && !showPassword;

    return (
      <View className={cn('w-full', containerClassName)}>
        {label && (
          <Text className="text-sm font-medium text-foreground mb-1.5">
            {label}
          </Text>
        )}
        <View
          className={cn(
            'flex-row items-center h-12 px-3 rounded-xl border bg-white',
            isFocused ? 'border-primary' : 'border-border',
            error && 'border-destructive'
          )}
        >
          {leftIcon && (
            <View className="mr-2">
              {leftIcon}
            </View>
          )}
          <TextInput
            ref={ref}
            className={cn(
              'flex-1 h-full text-base text-foreground',
              inputClassName
            )}
            placeholderTextColor={colors.muted.foreground}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            secureTextEntry={isSecure}
            {...props}
          />
          {isPassword && (
            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              className="ml-2 p-1"
            >
              {showPassword ? (
                <EyeOff size={20} color={colors.muted.foreground} />
              ) : (
                <Eye size={20} color={colors.muted.foreground} />
              )}
            </Pressable>
          )}
          {rightIcon && !isPassword && (
            <View className="ml-2">
              {rightIcon}
            </View>
          )}
        </View>
        {error && (
          <Text className="text-sm text-destructive mt-1">
            {error}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
