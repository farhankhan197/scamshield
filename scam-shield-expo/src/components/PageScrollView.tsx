import type { ComponentRef, PropsWithChildren, Ref } from 'react';
import { Platform, ScrollView, View, type ScrollViewProps } from 'react-native';

type PageScrollViewProps = PropsWithChildren<Pick<ScrollViewProps, 'contentContainerStyle'> & {
  nativeScrollRef?: Ref<ComponentRef<typeof ScrollView>>;
}>;

export function PageScrollView({ children, contentContainerStyle, nativeScrollRef }: PageScrollViewProps) {
  // The web shell owns vertical scrolling so the content and footer scroll together.
  if (Platform.OS === 'web') {
    return <View style={contentContainerStyle}>{children}</View>;
  }

  return <ScrollView ref={nativeScrollRef} contentContainerStyle={contentContainerStyle}>{children}</ScrollView>;
}
