// Team card component using these additional React Native components:
// 1. Image - team shield/logo
// 2. TouchableOpacity - wrap the card to make it pressable
// 3. ProgressBar (from expo) - show winRate visually
// 4. Badge - show number of titles
// 5. Switch - mark as favorite
// 6. Chip or Text with styled View - show league name
// 7. Divider (View with height 1) - separate sections
// Display fields: stadium, titles, founded, coach, winRate, league
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { Teams } from "../data/teams";

interface Props {
    team: Teams;
    isFavorite: boolean;
    onToggleFavorite: (teamId: string, isFavorite: boolean) => void;
}

export default function TeamCard({ team, isFavorite, onToggleFavorite }: Props) {
    const route = useRouter();
    const progressWidth = `${Math.round(team.winRate * 100)}%` as `${number}%`;

    return (
        <TouchableOpacity style={styles.card} onPress={() => route.push(`/team/${team.id}`)}>
            <View style={styles.headerRow}>
                <Image source={team.logo} style={styles.logo} />

                <View style={styles.headerTextContainer}>
                    <View style={styles.nameRow}>
                        <Text style={styles.name}>{team.name}</Text>
                        {isFavorite ? <MaterialIcons name="star" size={20} color="#f59e0b" /> : null}
                    </View>
                    <Text style={styles.city}>{team.city}</Text>
                    <Text style={styles.stadium}>{team.stadium}</Text>
                </View>

                <View style={styles.switchContainer}>
                    <Text style={styles.switchLabel}>Fav</Text>
                    <Switch
                        value={isFavorite}
                        onValueChange={(value) => onToggleFavorite(team.id, value)}
                        trackColor={{ false: "#d1d5db", true: "#facc15" }}
                        thumbColor={isFavorite ? "#b45309" : "#f9fafb"}
                    />
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.metaRow}>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{team.titles} titulos</Text>
                </View>
                <View style={styles.chip}>
                    <Text style={styles.chipText}>{team.league}</Text>
                </View>
            </View>

            <View style={styles.detailsRow}>
                <Text style={styles.detailText}>Fundado: {team.founded}</Text>
                <Text style={styles.detailText}>DT: {team.coach}</Text>
            </View>

            <View style={styles.progressSection}>
                <Text style={styles.progressLabel}>Win Rate {Math.round(team.winRate * 100)}%</Text>
                <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: progressWidth }]} />
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#ffffff",
        marginVertical: 8,
        borderRadius: 14,
        padding: 14,
        elevation: 3,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    logo: {
        width: 68,
        height: 68,
        marginRight: 12,
        borderRadius: 8,
    },
    headerTextContainer: {
        flex: 1,
    },
    nameRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    name: {
        fontSize: 17,
        fontWeight: "700",
        color: "#111827",
    },
    city: {
        fontSize: 13,
        color: "#4b5563",
        marginTop: 2,
    },
    stadium: {
        fontSize: 12,
        color: "#6b7280",
        marginTop: 4,
    },
    switchContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 8,
    },
    switchLabel: {
        fontSize: 11,
        color: "#6b7280",
        marginBottom: 2,
    },
    divider: {
        height: 1,
        backgroundColor: "#e5e7eb",
        marginVertical: 12,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    badge: {
        backgroundColor: "#111827",
        borderRadius: 999,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    badgeText: {
        color: "#f9fafb",
        fontSize: 12,
        fontWeight: "600",
    },
    chip: {
        backgroundColor: "#dbeafe",
        borderRadius: 999,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    chipText: {
        color: "#1e3a8a",
        fontSize: 12,
        fontWeight: "600",
    },
    detailsRow: {
        marginTop: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 8,
    },
    detailText: {
        fontSize: 12,
        color: "#374151",
        flexShrink: 1,
    },
    progressSection: {
        marginTop: 12,
    },
    progressLabel: {
        fontSize: 12,
        color: "#374151",
        marginBottom: 6,
        fontWeight: "600",
    },
    progressTrack: {
        height: 8,
        borderRadius: 999,
        backgroundColor: "#e5e7eb",
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#16a34a",
    },
});
