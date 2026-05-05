import { supabase } from './supabase';

export const signUp = async (fullName: string, email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) throw error;

  const user = data.user;

  if (!user) throw new Error('User not created');

  const { error: profileError } = await supabase.from('profiles').insert([
    {
      id: user.id,
      full_name: fullName,
      email,
    },
  ]);

  if (profileError) throw profileError;

  return user;
};

export const signIn = async (email: string, password: string) => {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};