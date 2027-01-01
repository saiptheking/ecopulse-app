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
import { Alert, Image, type ImageStyle, View } from 'react-native';
import { supabase } from '@/lib/supabase';
import type { Session } from '@supabase/supabase-js';
const SCREEN_OPTIONS = {
  title: 'Feed',
};

export default function Screen() {
    return (
        <>
        <Tabs.Screen options={SCREEN_OPTIONS} />
        <View className="flex-1 mt-[50px]">
            <Text variant="h2" className="text-center">Challenge Feed</Text>
            <ChallengeList/>
        </View>
        </>
    )
}
export function ChallengeList() {
    const [challenges, setChallenges] = useState<
  { id: string | null; name: string | null; description: string | null; co2: number | null; }[]
>([]);
    useEffect(() => {
        async function loadChallenges() {
                const { data, error } = await supabase
        .from("challenges")
        .select("id, name, description, co2")
        if (error) {
            Alert.alert("Challenges couldn't be retrieved", error.message)
            return
        }
        setChallenges(data ?? [])
        }
        loadChallenges()
    }, [])
    return (
        <View className="flex-1 items-center p-8">
        {challenges.map((challenge) => (
            <Challenge key={challenge.id ?? null} challengeId={challenge.id ?? null} name={challenge.name ?? "Loading"} description={challenge.description ?? "Loading"} co2={challenge.co2 ?? null}/>
        ))}
        </View>
    )


}
type ChallengeProps = {
    challengeId: string | null;
      name: string | null;
  description: string | null;
  co2: number | null;
}
export function Challenge({ challengeId, name, description, co2 }: ChallengeProps) {
    const [selectedFile, setSelectedFile] =
  useState<DocumentPicker.DocumentPickerAsset | null>(null);
const [uploading, setUploading] = useState(false);
async function selectFile() {
      const result = await DocumentPicker.getDocumentAsync({
    copyToCacheDirectory: true,
  });

  if (!result.canceled) {
    setSelectedFile(result.assets[0]);
  }
}
async function sendFile() {
      if (!selectedFile) {
    Alert.alert('No file', 'Select a file first.');
    return;
  }

  setUploading(true);
  const { data: { user } } = await supabase.auth.getUser();
    if (!user) Alert.alert('User not found');

    const response = await fetch(selectedFile.uri);
    const fileData = await response.arrayBuffer();

    const path =
      `${user!.id}/${Date.now()}-${selectedFile.name}`;

    const { error } = await supabase.storage
      .from('challenge-submissions')
      .upload(path, fileData, {
        contentType:
          selectedFile.mimeType ?? 'application/octet-stream',
        upsert: false,
      });

    if (error) Alert.alert(error.message);
  const { data: submission, error: submissionError } = await supabase
  .from('submissions')
  .insert({
    user_id: user!.id,
    challenge: challengeId,
    file_pathname: path,
    verified: false,
  });
  if (submissionError) Alert.alert(submissionError.message)
  const { error: emailError } = await supabase.functions.invoke(
  'notify-submission'
);

if (emailError) throw emailError;
    Alert.alert('Uploaded', 'Your file was sent successfully.');
    setUploading(false);
}
    return (
        <View className="m-[10px] p-[20px] border border-green-500 w-full rounded-xl bg-green-900">
            <View className="flex-row justify-between">
                <Text variant="large" className="color-primary">{name ?? null}</Text>
                <Text variant="large" className="color-secondary">{co2 ?? null}</Text>
            </View>
            <Text variant="small" className="color-secondary mt-4">{description ?? null}</Text>
        <Dialog className="mt-4">
      <DialogTrigger asChild>
        <Button variant="outline">
          <Text>Upload File</Text>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload File</DialogTitle>
          <DialogDescription>
            Upload and send an image of the action here
          </DialogDescription>
        </DialogHeader>
        <Button variant="secondary" onPress={selectFile}>
            <Text>{selectedFile ? selectedFile.name : 'Choose File'}</Text>
        </Button>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">
              <Text>Cancel</Text>
            </Button>
            
          </DialogClose>
          <Button onPress={sendFile}>
             <Text>{uploading ? 'Sending...' : 'Send File'}</Text>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
        </View>
    )
}