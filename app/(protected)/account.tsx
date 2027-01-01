import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, Tabs } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Image, type ImageStyle, View } from 'react-native';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';
import { Alert } from 'react-native';
const SCREEN_OPTIONS = {
  title: 'Account',
};

export default function Screen() {
    const router = useRouter()
    const [profile, setProfile] = React.useState<{
  id: string | null;
  name: string | null;
  grade: number | null;
  rank: number | null;
  co2: number | null;
} | null>(null);
    async function signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) {
            Alert.alert("Sign out failed", error.message)
            return

        }
        router.replace("/")
    }
    React.useEffect(() => {
        async function getUser() {
        const { data, error } =  await supabase.auth.getUser()
        if (error) {
            Alert.alert("User info failed", error.message)
        }
           const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('id, name, grade, rank, co2')
      .eq('id', data.user!.id)
      .single();
          if (!data.user) {
      setProfile(null);
      router.replace('/');
      return;
    }
      setProfile(profileData)
        }
        getUser()
    }, [router])
    return (
        <>
        <Tabs.Screen options={SCREEN_OPTIONS} />
        <View className="flex-1 gap-8 m-[30px] border border-green-500 rounded-xl p-[20px] ">
        <View>
            <Text>Name: {profile?.name ?? 'Loading...'}</Text>
            <Text>Grade: {profile?.grade ?? '-'}</Text>
            <Text>Rank: {profile?.rank ?? '-'}</Text>
            <Text>CO2: {profile?.co2 ?? "-"}</Text>
        </View>
                  <Button variant="secondary" onPress={signOut}>
        <Text>Sign Out</Text>
      </Button>
      <Button variant="destructive">
        <Text>Delete Profile</Text>
      </Button>
      <Text variant="small">Questions? Contact hello@ecopulse.dev.</Text>
        </View>
        </>
    )
}