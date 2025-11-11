import React, {createContext, useContext, useEffect, useState, ReactNode} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Alert} from 'react-native';
import {GoogleSignin, statusCodes} from '@react-native-google-signin/google-signin';

type AuthContextType = {
  user: any | null;
  token: string | null;
  restoring: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  restoring: true,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({children}: {children: ReactNode}) => {
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(true);

  useEffect(() => {
	const restore = async () => {
	  try {
		const saved = await AsyncStorage.getItem('@auth');
		if (saved) {
		  const parsed = JSON.parse(saved);
		  setUser(parsed.user);
		  setToken(parsed.token);
		}
	  } catch (e) {
		console.warn('Restore auth failed', e);
	  } finally {
		setRestoring(false);
	  }
	};
	restore();
  }, []);

  const signInWithGoogle = async () => {
	try {
	  await GoogleSignin.hasPlayServices();
	  const userInfo = await GoogleSignin.signIn();
	  const tokens = await GoogleSignin.getTokens();
	  const resolvedUser = (userInfo as any).user ?? userInfo;
	  setUser(resolvedUser);
	  setToken(tokens.accessToken ?? null);
	  await AsyncStorage.setItem('@auth', JSON.stringify({user: resolvedUser, token: tokens.accessToken}));
	} catch (error: any) {
	  if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
		Alert.alert('Sign-in cancelled');
	  } else if (error?.code === statusCodes.IN_PROGRESS) {
		Alert.alert('Sign-in in progress');
	  } else if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
		Alert.alert('Play services not available or outdated');
	  } else {
		Alert.alert('Sign-in error', String(error));
	  }
	}
  };

  const signOut = async () => {
	try {
	  await GoogleSignin.signOut();
	} catch (e) {
	  console.warn('Google sign out error', e);
	}
	setUser(null);
	setToken(null);
	await AsyncStorage.removeItem('@auth');
  };

  return (
	<AuthContext.Provider value={{user, token, restoring, signInWithGoogle, signOut}}>
	  {children}
	</AuthContext.Provider>
  );
};

export default AuthContext;