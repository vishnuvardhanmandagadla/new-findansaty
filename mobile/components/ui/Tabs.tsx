import React, { createContext, useContext, useState } from 'react';
import { View, Text, Pressable, type ViewProps } from 'react-native';
import { cn } from '@/lib/utils';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs provider');
  }
  return context;
}

interface TabsProps extends ViewProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function Tabs({
  value,
  onValueChange,
  children,
  className,
  ...props
}: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <View className={cn('w-full', className)} {...props}>
        {children}
      </View>
    </TabsContext.Provider>
  );
}

interface TabsListProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function TabsList({ children, className, ...props }: TabsListProps) {
  return (
    <View
      className={cn(
        'flex-row bg-muted p-1 rounded-xl',
        className
      )}
      {...props}
    >
      {children}
    </View>
  );
}

interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export function TabsTrigger({
  value,
  children,
  className,
  icon,
  disabled,
}: TabsTriggerProps) {
  const { value: selectedValue, onValueChange } = useTabs();
  const isSelected = selectedValue === value;
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 10, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 400 });
  };

  return (
    <Animated.View style={[{ flex: 1 }, animatedStyle]}>
      <Pressable
        onPress={() => !disabled && onValueChange(value)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        className={cn(
          'flex-1 flex-row items-center justify-center py-2.5 px-3 rounded-lg',
          isSelected ? 'bg-white shadow-sm' : 'bg-transparent',
          disabled && 'opacity-50',
          className
        )}
      >
        {icon && (
          <View className="mr-2">
            {icon}
          </View>
        )}
        <Text
          className={cn(
            'text-sm font-medium',
            isSelected ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          {children}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

interface TabsContentProps extends ViewProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function TabsContent({
  value,
  children,
  className,
  ...props
}: TabsContentProps) {
  const { value: selectedValue } = useTabs();

  if (selectedValue !== value) {
    return null;
  }

  return (
    <View className={cn('mt-4', className)} {...props}>
      {children}
    </View>
  );
}
