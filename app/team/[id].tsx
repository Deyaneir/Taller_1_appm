import { Stack, useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { teams } from "../../data/teams";

export default function TeamDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const team = teams.find((t) => t.id === id);

    if (!team) {
        return (
            <View style={styles.container}>
                <Text>Equipo no encontrado</Text>
            </View>
        );
    } 
    const progressWidth = `${Math.round(team.winRate * 100)}%` as `${number}%`;

    return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: team.name }} />

      <Image source={team.logo} style={styles.logo} resizeMode="contain" />
      <Text style={styles.name}>{team.name}</Text>
      <Text style={styles.city}>{team.city}</Text>

            <View style={styles.divider} />

            <View style={styles.infoBlock}>
                <Text style={styles.infoLabel}>Estadio</Text>
                <Text style={styles.infoValue}>{team.stadium}</Text>
            </View>

            <View style={styles.row}>
                <View style={styles.statCard}>
                    <Text style={styles.statLabel}>Titulos</Text>
                    <Text style={styles.statValue}>{team.titles}</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statLabel}>Fundado</Text>
                    <Text style={styles.statValue}>{team.founded}</Text>
                </View>
            </View>

            <View style={styles.infoBlock}>
                <Text style={styles.infoLabel}>Director Tecnico</Text>
                <Text style={styles.infoValue}>{team.coach}</Text>
            </View>

            <View style={styles.infoBlock}>
                <Text style={styles.infoLabel}>Liga</Text>
                <View style={styles.leagueChip}>
                    <Text style={styles.leagueText}>{team.league}</Text>
                </View>
            </View>

            <View style={styles.infoBlock}>
                <Text style={styles.infoLabel}>Win Rate {Math.round(team.winRate * 100)}%</Text>
                <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: progressWidth }]} />
                </View>
            </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#f0f0f0",
        paddingHorizontal: 18,
        paddingTop: 24,
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    logo: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    name: {
        fontSize: 26,
        fontWeight: "bold",
        color:"black",
        marginBottom: 8,
    },
    city: {
        fontSize: 16,
        color: "gray",
        marginBottom: 10,
    },
    divider: {
        width: "100%",
        height: 1,
        backgroundColor: "#d1d5db",
        marginVertical: 12,
    },
    infoBlock: {
        width: "100%",
        marginTop: 10,
    },
    infoLabel: {
        fontSize: 12,
        color: "#6b7280",
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        color: "#111827",
        fontWeight: "600",
    },
    row: {
        width: "100%",
        flexDirection: "row",
        gap: 10,
        marginTop: 10,
    },
    statCard: {
        flex: 1,
        backgroundColor: "#ffffff",
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 12,
        elevation: 2,
    },
    statLabel: {
        fontSize: 12,
        color: "#6b7280",
    },
    statValue: {
        fontSize: 22,
        marginTop: 4,
        color: "#111827",
        fontWeight: "bold",
    },
    leagueChip: {
        alignSelf: "flex-start",
        backgroundColor: "#dbeafe",
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    leagueText: {
        color: "#1e3a8a",
        fontWeight: "600",
        fontSize: 12,
    },
    progressTrack: {
        width: "100%",
        height: 10,
        borderRadius: 999,
        backgroundColor: "#e5e7eb",
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#16a34a",
    },
});