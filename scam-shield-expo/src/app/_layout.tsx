import React, { useEffect, useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Slot, usePathname, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import {
  NotoSans_400Regular,
  NotoSans_600SemiBold,
  NotoSans_700Bold,
} from '@expo-google-fonts/noto-sans';
import {
  NotoSansDevanagari_400Regular,
  NotoSansDevanagari_600SemiBold,
  NotoSansDevanagari_700Bold,
} from '@expo-google-fonts/noto-sans-devanagari';
import {
  NotoSansTamil_400Regular,
  NotoSansTamil_600SemiBold,
  NotoSansTamil_700Bold,
} from '@expo-google-fonts/noto-sans-tamil';

import '@/theme/tokens.css';
import { AppFooter } from '@/components/AppFooter';
import { AppHeader } from '@/components/AppHeader';
import { GameBackdrop } from '@/components/GameUI';
import { ModalsHost } from '@/components/Modals';
import { PageTransition } from '@/components/PageTransition';
import { GameProvider, useGame } from '@/engine/gameStore';
import { SoundFX } from '@/engine/sound';
import { TOKENS } from '@/theme/tokens';

void SplashScreen.preventAutoHideAsync();

function AppShell() {
  const router = useRouter();
  const pathname = usePathname();
  const webScroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [homeScrollKey, setHomeScrollKey] = useState(0);
  const {
    lang,
    reducedMotion,
    modal,
    scenarios,
    openModal,
    closeModal,
    prepareLevelQueue,
    prepareTrackQueue,
  } = useGame();

  useEffect(() => {
    webScroll.current?.scrollTo({ y: 0, animated: false });
  }, [pathname, lang]);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const unlockOnce = () => {
      void SoundFX.unlock();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && e.shiftKey && (e.key === 'F' || e.key === 'f')) ||
        (e.altKey && (e.key === 'F' || e.key === 'f'))
      ) {
        e.preventDefault();
        if (modal === 'facilitator') {
          closeModal();
        } else {
          openModal('facilitator');
        }
      } else if (e.key === 'Escape' && modal !== 'none') {
        closeModal();
      }
    };

    window.addEventListener('pointerdown', unlockOnce, { once: true });
    window.addEventListener('keydown', unlockOnce, { once: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeModal, modal, openModal]);

  const page = (
    <PageTransition routeKey={`${pathname}:${lang}:${pathname === '/' ? homeScrollKey : 0}`} reducedMotion={reducedMotion}>
      <Slot />
    </PageTransition>
  );

  return (
    <SafeAreaView style={styles.safeRoot} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <GameBackdrop />
      <View style={styles.container}>
        <AppHeader
          onHomePress={() => {
            if (pathname !== '/') return;
            if (Platform.OS === 'web') webScroll.current?.scrollTo({ y: 0, animated: false });
            else setHomeScrollKey((key) => key + 1);
          }}
        />
        {Platform.OS === 'web' ? (
          <ScrollView ref={webScroll} style={styles.mainContent} contentContainerStyle={styles.webContent}>
            {page}
            <AppFooter />
          </ScrollView>
        ) : (
          <>
            <View style={styles.mainContent}>{page}</View>
            <AppFooter />
          </>
        )}
      </View>
      <ModalsHost
        onJumpLevel={(lvl) => {
          prepareLevelQueue(lvl);
          const hasTimer = scenarios.some((s) => s.level === lvl && Boolean(s.timedSeconds));
          router.replace(hasTimer ? '/briefing' : `/play/${lvl}`);
        }}
        onJumpTrack={(trackId) => {
          prepareTrackQueue(trackId);
          router.replace(`/play/${trackId}`);
        }}
        onJumpSummary={() => {
          router.replace('/summary');
        }}
        onExitToMap={() => {
          router.replace('/');
        }}
      />
    </SafeAreaView>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
    NotoSans_400Regular,
    NotoSans_600SemiBold,
    NotoSans_700Bold,
    NotoSansDevanagari_400Regular,
    NotoSansDevanagari_600SemiBold,
    NotoSansDevanagari_700Bold,
    NotoSansTamil_400Regular,
    NotoSansTamil_600SemiBold,
    NotoSansTamil_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (Platform.OS !== 'web' && !fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <GameProvider>
        <AppShell />
      </GameProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeRoot: {
    flex: 1,
    backgroundColor: TOKENS.bg,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  mainContent: {
    flex: 1,
    minHeight: 0,
  },
  webContent: {
    flexGrow: 1,
  },
});
