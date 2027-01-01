import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, Tabs } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useEffect, useState } from 'react';
import { Alert, Image, type ImageStyle, View, ScrollView } from 'react-native';
import { supabase } from '@/lib/supabase';
import type { Session } from '@supabase/supabase-js';
import { useRouter } from 'expo-router';
const SCREEN_OPTIONS = {
  title: 'Review',
};

export default function Screen() {
    return (
        <>
        <Tabs.Screen options={SCREEN_OPTIONS} />
        <ScrollView className="flex-1 mt-[50px]">
            <Text variant="h2" className="text-center">Review</Text>
            <SubmissionList/>
        </ScrollView>
        </>
    )
}
export function SubmissionList() {
    const [submissions, setSubmissions] = useState<
  { id: string | null; user_id: string | null; verified: boolean | null; challenge: string | null; file_pathname: string | null; }[]
>([]);
    useEffect(() => {
        async function loadSubmissions() {
                const { data, error } = await supabase
        .from("submissions")
        .select("id, user_id, verified, challenge, file_pathname")
        .eq("verified", false)
        if (error) {
            Alert.alert("Submissions couldn't be retrieved", error.message)
            return
        }
        setSubmissions(data ?? [])
        }
        loadSubmissions()
    })
    return (
        <View className="flex-1 items-center p-8">
        {submissions.map((submission) => (
            <Submission key={submission.id ?? null} submissionId={submission.id ?? null} challenge={submission.challenge ?? null} verified={submission.verified ?? null} user_id={submission.user_id ?? null} file={submission.file_pathname ?? null}/>
        ))}
        </View>
    )


}
type SubmissionProps = {
    submissionId: string | null; user_id: string | null; verified: boolean | null; challenge: string | null; file: string | null;
}
export function Submission({ submissionId, user_id, verified, challenge, file }: SubmissionProps) {
    const [name, setName] = useState("") 
    const [challengeName, setChallengeName] = useState("")
    const [url, setUrl] = useState("")
        useEffect(() => {
        async function getSubmission() {
            const { data } = await supabase
            .from('profiles')
            .select('name')
            .eq("id", user_id!)
            .single()
            if (!data?.name) return;
            setName(data!.name)
            const { data: challengeData } = await supabase
            .from("challenges")
            .select("name")
            .eq("id", challenge!)
            .single()
            if (!challengeData?.name) return;
            setChallengeName(challengeData!.name)
            const { data: UriData } = await supabase.storage
            .from("challenge-submissions")
            .createSignedUrl(file!, 5 * 60);
            if (!UriData?.signedUrl) return;
            setUrl(UriData!.signedUrl)
        }
        getSubmission()
    }, [])
async function verify() {
  const { data: { user } } = await supabase.auth.getUser();
    if (!user) Alert.alert('User not found');

    const { data: submission } = await supabase
    .from("submissions")
    .update({ verified: true })
    .eq("id", submissionId!)
    Alert.alert("Successful verification")
}
    return (
        <View className="m-[10px] p-[20px] border border-green-500 w-full rounded-xl bg-green-900">
            <View className="flex-row justify-between">
                <Text variant="large" className="color-primary">{name ?? "Loading"}</Text>
                <Text variant="large" className="color-secondary">{challengeName ?? "Loading"}</Text>
            </View>
            <Image
  source={{ uri: url }}
  style={{ width: 300, height: 300 }}
  resizeMode="contain"
  className="mt-5"
/>
        <Button onPress={verify}>
            <Text>Verify</Text>
        </Button>
        </View>
    )
}