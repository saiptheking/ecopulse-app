import Auth from '@/components/Auth';
import { supabase } from '@/lib/supabase';
import type { Session } from '@supabase/supabase-js';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { useEffect, useState } from 'react';

export default function ProtectedLayout() {
      const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isReviewer, setIsReviewer] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession);
        setAuthReady(true);
      }
    );

    return () => subscription.unsubscribe();

}, [])
  useEffect(() => {
    async function getReviewer() {
    if (!session) return;
    const { data } =  await supabase
    .from("profiles")
    .select("is_reviewer")
    .eq("id", session.user.id)
    .single()
    setIsReviewer(data!.is_reviewer)
    }
    getReviewer()
  })
      if (!authReady) return null;
  if (!session) return (
  <View className="flex-1 bg-background">
  <Auth />
  </View>
  );
    return (
    <Tabs   screenOptions={{
    headerShown: false,
    tabBarIconStyle: { height: 15 },
    tabBarLabelStyle: {
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    tabBarItemStyle: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    tabBarStyle: {
      height: 64,
    },
  }}>  <Tabs.Screen
    name="feed"
    options={{
      title: 'Feed',
      tabBarIcon: () => null,
    }}
  />
  <Tabs.Screen
    name="leaderboard"
    options={{
      title: 'Leaderboard',
      tabBarIcon: () => null,
    }}
  />
    <Tabs.Screen
    name="account"
    options={{
      title: 'Account',
      tabBarIcon: () => null,
    }}
  />
      <Tabs.Screen
    name="review"
    options={{
      title: 'Review',
      tabBarIcon: () => null,
      href: isReviewer ? undefined : null,
    }}
  />
  </Tabs>
  );
}