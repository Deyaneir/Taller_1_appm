import { Stack } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import TeamCard from "../components/TeamCard";
import { teams } from "../data/teams";
// Team card using: Image, Text, Chip (league), Badge (titles count),
// ProgressBar (winRate), Divider, Switch (mark as favorite)
// Favorite state is stored locally (in-session only)
export default function HomeScreen() {
  const [favoriteTeamId, setFavoriteTeamId] = useState<string | null>(null);

  const handleFavoriteChange = (teamId: string, isFavorite: boolean) => {
    const nextFavoriteId = isFavorite ? teamId : null;
    setFavoriteTeamId(nextFavoriteId);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Equipos del Ecuador" }} />

      <FlatList
        data={teams}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TeamCard
            team={item}
            isFavorite={favoriteTeamId === item.id}
            onToggleFavorite={handleFavoriteChange}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  list: {
    padding: 10,
  },
});