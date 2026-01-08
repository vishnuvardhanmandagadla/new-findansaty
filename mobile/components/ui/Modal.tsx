import React from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  Pressable,
  type ModalProps as RNModalProps,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react-native';
import { colors } from '@/theme/colors';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';

interface ModalProps extends Omit<RNModalProps, 'visible'> {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
  showCloseButton?: boolean;
  contentClassName?: string;
}

export function Modal({
  open,
  onClose,
  children,
  title,
  description,
  showCloseButton = true,
  contentClassName,
  ...props
}: ModalProps) {
  return (
    <RNModal
      visible={open}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
      {...props}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <Pressable
          className="flex-1 bg-black/50 justify-end"
          onPress={onClose}
        >
          <Animated.View
            entering={SlideInDown.springify().damping(15)}
            exiting={SlideOutDown}
          >
            <Pressable onPress={(e) => e.stopPropagation()}>
              <View
                className={cn(
                  'bg-card rounded-t-3xl max-h-[90%]',
                  contentClassName
                )}
              >
                {/* Header */}
                {(title || showCloseButton) && (
                  <View className="flex-row items-center justify-between px-6 pt-6 pb-4 border-b border-border">
                    <View className="flex-1">
                      {title && (
                        <Text className="text-xl font-semibold text-foreground">
                          {title}
                        </Text>
                      )}
                      {description && (
                        <Text className="text-sm text-muted-foreground mt-1">
                          {description}
                        </Text>
                      )}
                    </View>
                    {showCloseButton && (
                      <Pressable
                        onPress={onClose}
                        className="w-8 h-8 items-center justify-center rounded-full bg-muted ml-4"
                      >
                        <X size={18} color={colors.muted.foreground} />
                      </Pressable>
                    )}
                  </View>
                )}

                {/* Content */}
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  <View className="p-6">
                    {children}
                  </View>
                </ScrollView>
              </View>
            </Pressable>
          </Animated.View>
        </Pressable>
      </KeyboardAvoidingView>
    </RNModal>
  );
}

// Alert Dialog variant
interface AlertDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'destructive';
}

export function AlertDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
}: AlertDialogProps) {
  return (
    <RNModal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        className="flex-1 bg-black/50 items-center justify-center p-6"
        onPress={onClose}
      >
        <Pressable onPress={(e) => e.stopPropagation()}>
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            className="bg-card rounded-2xl w-full max-w-sm overflow-hidden"
          >
            <View className="p-6">
              <Text className="text-lg font-semibold text-foreground text-center">
                {title}
              </Text>
              <Text className="text-sm text-muted-foreground text-center mt-2">
                {description}
              </Text>
            </View>
            <View className="flex-row border-t border-border">
              <Pressable
                onPress={onClose}
                className="flex-1 py-4 items-center border-r border-border"
              >
                <Text className="text-base font-medium text-muted-foreground">
                  {cancelText}
                </Text>
              </Pressable>
              <Pressable
                onPress={onConfirm}
                className="flex-1 py-4 items-center"
              >
                <Text
                  className={cn(
                    'text-base font-semibold',
                    variant === 'destructive' ? 'text-destructive' : 'text-primary'
                  )}
                >
                  {confirmText}
                </Text>
              </Pressable>
            </View>
          </Animated.View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
