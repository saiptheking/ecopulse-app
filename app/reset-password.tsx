import { ResetPasswordForm } from '@/components/reset-password-form';
import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
export default function ResetPasswordScreen() {
    const { code } = useLocalSearchParams<{ code?: string }>();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
    const params = useLocalSearchParams();
console.log('Reset link params:', params);
  useEffect(() => {
    if (!code) {
      setError('The reset link is missing its code.');
      return;
    }

    supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
      if (error) setError(error.message);
      else setReady(true);
    });
  }, [code]);

  if (error) return <Text>{error}</Text>;
  if (!ready) return <Text>Preparing password reset...</Text>;
  return (
    <View className="flex-1 justify-center bg-background p-4">
      <ResetPasswordForm />
    </View>
  );
}