import { Button, buttonVariants, buttonTextVariants } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, Tabs, useRouter } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import 'react-native-url-polyfill/auto'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { JwtPayload } from '@supabase/supabase-js'
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { Image, type ImageStyle, View } from 'react-native';
const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
};

const SCREEN_OPTIONS = {
  title: 'Welcome',
  headerRight: () => <ThemeToggle />,
};

const IMAGE_STYLE: ImageStyle = {
  height: 76,
  width: 76,
};

export default function Screen() {
  const { colorScheme } = useColorScheme();
  const router = useRouter()
  const [claims, setClaims] = useState<JwtPayload | null>(null)
  useEffect(() => {
supabase.auth.getClaims().then(({ data }) => {
  setClaims(data?.claims ?? null);
});

supabase.auth.onAuthStateChange(() => {
  supabase.auth.getClaims().then(({ data }) => {
    setClaims(data?.claims ?? null);
  });
});
  }, [])
  return (
    <>
      <Tabs.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1 items-center gap-8 p-4 bg-background">
        <LinearGradient
        // Background Linear Gradient
        colors={['rgba(0, 116, 15, 0.8)', 'transparent']}
  style={{
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 150,
  }}
      />
              <LinearGradient
        // Background Linear Gradient
        colors={['transparent', 'rgba(0, 116, 15, 0.8)']}
  style={{
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 150,
  }}
      />

        <View className="pt-8">
          <View className="pt-[100px]">
            <Animated.View entering={FadeInDown.delay(600).duration(800)}>
            <Text variant="h1" className="text-6xl">Welcome to</Text>
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(1200).duration(800)}>
            <Text className="text-green-500 text-6xl" variant="h1">EcoPulse</Text>
            </Animated.View>
          </View>
          <Animated.View className="self-center pt-[120px]" entering={FadeInDown.delay(1600).duration(800)}>
          <Button onPress={() => router.push("/feed")} className="w-40 h-[50px] rounded-full">
            <Text className="text-xl">Get Started</Text>
          </Button>
          </Animated.View>
        </View>
      </View>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
