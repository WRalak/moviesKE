import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { View, StyleSheet } from "react-native";
import { BookmarkProvider } from "../app/context/BookmarkContext";

export default function RootLayout() {
  return (
    <BookmarkProvider>
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        {/* Status bar style (light or dark) */}
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="movie/[id]" options={{ title: "Movie Details" }} />
        </Stack>
      </SafeAreaView>
    </SafeAreaProvider>
    </BookmarkProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});

