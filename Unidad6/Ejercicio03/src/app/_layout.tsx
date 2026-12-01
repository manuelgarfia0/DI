import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="Ejercicio 03" options={{ headerShown: false }}/>
  </Stack>;
}
