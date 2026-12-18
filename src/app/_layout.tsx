import { Stack } from "expo-router";
import { InscriptionsProvider } from "../context/InscriptionsContext";
export default function RootLayout() {
  return (
    <InscriptionsProvider>
      <Stack><Stack.Screen name="(tabs)" options={{ headerShown: false }} /></Stack>
    </InscriptionsProvider>
  );
}