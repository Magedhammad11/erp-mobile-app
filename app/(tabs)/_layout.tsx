import { Stack } from 'expo-router';
import { ThemeProvider } from './theme';

export default function Layout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="home" />
        <Stack.Screen name="educational" />
        <Stack.Screen name="food" />
        <Stack.Screen name="industrial" />
        <Stack.Screen name="cart" />
        <Stack.Screen name="register" />
        <Stack.Screen name="profile" />
      </Stack>
    </ThemeProvider>
  );
}