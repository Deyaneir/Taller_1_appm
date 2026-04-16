import { Stack} from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "black" },
        headerTintColor: "yellow",
        headerTitleStyle: { fontWeight: "bold" },
      }}
      />
  );
}
      