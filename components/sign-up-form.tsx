import { SocialConnections } from '@/components/social-connections';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { supabase } from "../lib/supabase"
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import * as React from 'react';
import { Pressable, TextInput, View, Alert } from 'react-native';
type SignUpFormProps = {
  onSignIn: () => void;
};
export function SignUpForm({ onSignIn }: SignUpFormProps) {
  const passwordInputRef = React.useRef<TextInput>(null);
  const [email, setEmail] = React.useState('');
const [password, setPassword] = React.useState('');
const [loading, setLoading] = React.useState(false);
const [name, setName] = React.useState('');
const [grade, setGrade] = React.useState("");
const [errorMessage, setErrorMessage] = React.useState('');
  function onEmailSubmitEditing() {
    passwordInputRef.current?.focus();
  }

  async function onSubmit() {
          setLoading(true)
          const {
            data: { session },
            error: signUpError,
          } = await supabase.auth.signUp({
            email: email,
            password: password,
              options: {
                emailRedirectTo: 'ecopulse://--/auth/callback',
    data: {
      name,
      grade: Number(grade),
    },
  },
          })
      
          if (signUpError) {
            Alert.alert(signUpError.message)
            return
            }
          if (!session) {
            Alert.alert('Please check your inbox for email verification!')
            return
            }
          setLoading(false)

  }

  return (
    <View className="gap-6">
      <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
        <CardHeader>
          <CardTitle className="text-center text-xl sm:text-left">Create your account</CardTitle>
          <CardDescription className="text-center sm:text-left">
            Welcome! Please fill in the details to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="m@example.com"
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                onSubmitEditing={onEmailSubmitEditing}
                returnKeyType="next"
                submitBehavior="submit"
                value={email}
                onChangeText={setEmail}
              />
            </View>
            <View className="gap-1.5">
              <View className="flex-row items-center">
                <Label htmlFor="password">Password</Label>
              </View>
              <Input
                ref={passwordInputRef}
                id="password"
                secureTextEntry
                returnKeyType="next"
                onSubmitEditing={onSubmit}
                value={password}
                onChangeText={setPassword}
              />

            </View>
                                      <View className="gap-1.5">
              <View className="flex-row items-center">
                <Label htmlFor="text">Name</Label>
              </View>
              <Input
                id="name"
                returnKeyType="next"
                onSubmitEditing={onSubmit}
                value={name}
                onChangeText={setName}
              />
            </View>
                                      <View className="gap-1.5">
              <View className="flex-row items-center">
                <Label htmlFor="number">Grade</Label>
              </View>
              <Input
                id="grade"
                
                returnKeyType="send"
                keyboardType="numeric"
                onSubmitEditing={onSubmit}
                value={grade}
                onChangeText={setGrade}
              />
            </View>
            <Button className="w-full" onPress={onSubmit}>
              <Text>Continue</Text>
            </Button>
          </View>
          <Text className="text-center text-sm">
            Already have an account?{' '}
            <Pressable
              onPress={onSignIn}>
              <Text className="text-sm underline underline-offset-4">Sign in</Text>
            </Pressable>
          </Text>
        </CardContent>
      </Card>
    </View>
  );
}
