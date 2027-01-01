import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import * as React from 'react';
import { TextInput, View, Alert } from 'react-native';
import { supabase } from "../lib/supabase"
import { useRouter } from 'expo-router';
export function ResetPasswordForm() {
  const [password, setPassword] = React.useState("")
  function onPasswordSubmitEditing() {
    }
  const router = useRouter()
  async function onSubmit() {
    const { error } = await supabase.auth.updateUser({ password: password })
    if (!error) Alert.alert("Reset successful"); else return;
    await supabase.auth.signOut()
    router.replace("/feed")
  }

  return (
    <View className="gap-6">
      <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
        <CardHeader>
          <CardTitle className="text-center text-xl sm:text-left">Reset password</CardTitle>
          <CardDescription className="text-center sm:text-left">
            Set a new password
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-1.5">
              <View className="flex-row items-center">
                <Label htmlFor="password">New password</Label>
              </View>
              <Input
                id="password"
                secureTextEntry
                returnKeyType="send"
                submitBehavior="submit"
                onSubmitEditing={onPasswordSubmitEditing}
                value={password}
                onChangeText={setPassword}
              />
            </View>
            <Button className="w-full" onPress={onSubmit}>
              <Text>Reset Password</Text>
            </Button>
          </View>
        </CardContent>
      </Card>
    </View>
  );
}
