import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, Tabs } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Image, type ImageStyle, View, Alert } from 'react-native';
import { supabase } from '@/lib/supabase';
import type { Session } from '@supabase/supabase-js';
const SCREEN_OPTIONS = {
  title: 'Leaderboard',
};

export default function Screen() {
    return (
        <>
        <Tabs.Screen options={SCREEN_OPTIONS} />
        <Leaderboard/>
        </>
    )
}

export function Leaderboard() {
        const [profiles, setProfiles] = React.useState<
      { id: string | null; name: string | null; rank: number | null; grade: number | null; co2: number | null; }[]
    >([]);
    const [grade, setGrade] = React.useState(9)
        React.useEffect(() => {
            async function loadProfiles() {
                    const { data, error } = await supabase
            .from("profiles")
            .select("id, name, rank, grade, co2")
            .eq("grade", grade)
            .order("rank", { ascending: true })
            if (error) {
                Alert.alert("Profiles couldn't be retrieved", error.message)
                return
            }
            setProfiles(data ?? [])
            }
            loadProfiles()
        }, [grade])
        return (
            <View className="flex-1 items-center p-8">
                <Text variant="h2" className="mt-5">Leaderboard</Text>
                <View className="w-full flex-row justify-between gap-2 px-2">
                <Button variant="outline" className="flex-1 w-full" onPress={() => {setGrade(9)}}>
                    <Text>9th</Text>
                </Button>
                <Button variant="outline" className="flex-1" onPress={() => {setGrade(10)}}>
                    <Text>10th</Text>
                </Button>
                <Button variant="outline" className="flex-1" onPress={() => {setGrade(11)}}>
                    <Text>11th</Text>
                </Button>
                <Button variant="outline" className="flex-1" onPress={() => {setGrade(12)}}>
                    <Text>12th</Text>
                </Button>
                </View>
                {profiles.map((profile) => (
                    <Challenge key={profile.id ?? null} name={profile.name ?? "Loading"} rank={profile.rank}/>
                ))}
            </View>
        )
}
type EntryProps = {
      name: string | null;
  rank: number | null;
}
export function Challenge({ name, rank }: EntryProps) {
    return (
        <View className="m-[10px] p-[20px] border border-green-500 w-full rounded-xl">
            <View className="flex-row justify-between">
                <Text variant="large" className="color-primary">{name ?? null}</Text>
                <Text variant="large" className="color-secondary">{rank ?? null}</Text>
            </View>
        </View>
    )
}