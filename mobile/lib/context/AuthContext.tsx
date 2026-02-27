import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { createContext, ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { AuthContextType } from '../types/auth';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const TOKEN_KEY = 'auth_token';

const AuthProvider = ({ children }: AuthProviderProps) => {
  const router = useRouter();

  const [user, setUser] = useState<any>(null); // full user info
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [initialLoadComplete, setInitialLoadComplete] = useState<boolean>(false);

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync(TOKEN_KEY);
        const storedUser = await AsyncStorage.getItem('data');

        if (storedToken) setToken(storedToken);
        if (storedUser) setUser(JSON.parse(storedUser));
      } catch (err) {
        console.log('Failed to load auth:', err);
      } finally {
        setLoading(false);
        setInitialLoadComplete(true);
      }
    };

    loadAuth();
  }, []);

  useEffect(() => {
    if (initialLoadComplete && !token) {
      router.replace('/(auth)/login');
    }
  }, [token, initialLoadComplete, router]);

  const signIn = async (newToken: string, newUser: any) => {
    try {
      await SecureStore.setItemAsync(TOKEN_KEY, newToken, {
        keychainAccessible: SecureStore.WHEN_UNLOCKED,
      });

      await AsyncStorage.setItem('data', JSON.stringify(newUser));

      setToken(newToken);
      setUser(newUser);
    } catch (err) {
      console.log('Sign in failed:', err);
    }
  };

  const signOut = async () => {
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      await AsyncStorage.removeItem('data');
      setToken(null);
      setUser(null);
    } catch (err) {
      console.log('Sign out failed:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ loading, token, user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
