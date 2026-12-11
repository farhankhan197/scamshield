import type { PropsWithChildren } from 'react';
import { Platform, ScrollView, View, type ScrollViewProps } from 'react-native';

type PageScrollViewProps = PropsWithChildren<Pick<ScrollViewProps, 'contentContainerStyle'>>;

export function PageScrollView({ children, contentContainerStyle }: PageScrollViewProps) {
  // The web shell owns vertical scrolling so the content and footer scroll together.
  if (Platform.OS === 'web') {
    return <View style={contentContainerStyle}>{children}</View>;
  }

  return <ScrollView contentContainerStyle={contentContainerStyle}>{children}</ScrollView>;
}
