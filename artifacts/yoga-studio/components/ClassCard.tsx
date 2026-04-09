import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

import { YogaClass, formatClassDate } from "@/data/classes";
import { useColors } from "@/hooks/useColors";

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "#6aab7f",
  Intermediate: "#e09940",
  Advanced: "#c4704a",
  "All Levels": "#5c7a5f",
};

type Props = {
  item: YogaClass;
  isBooked: boolean;
};

export function ClassCard({ item, isBooked }: Props) {
  const colors = useColors();
  const router = useRouter();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const onPressIn = () => {
    scale.value = withSpring(0.97, { damping: 20, stiffness: 300 });
  };
  const onPressOut = () => {
    scale.value = withSpring(1, { damping: 20, stiffness: 300 });
  };

  return (
    <Animated.View style={animStyle}>
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={() => router.push(`/class/${item.id}`)}
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      >
        <View style={styles.header}>
          <View style={[styles.stylePill, { backgroundColor: colors.muted }]}>
            <Text style={[styles.styleText, { color: colors.mutedForeground }]}>{item.style}</Text>
          </View>
          {isBooked && (
            <View style={[styles.bookedBadge, { backgroundColor: colors.primary + "20" }]}>
              <Feather name="check-circle" size={12} color={colors.primary} />
              <Text style={[styles.bookedText, { color: colors.primary }]}>Booked</Text>
            </View>
          )}
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>{item.title}</Text>
        <Text style={[styles.instructor, { color: colors.mutedForeground }]}>with {item.instructor}</Text>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Feather name="calendar" size={13} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {formatClassDate(item.date)}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Feather name="clock" size={13} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {item.time} · {item.duration}min
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={[styles.levelBadge, { backgroundColor: LEVEL_COLORS[item.level] + "22" }]}>
            <Text style={[styles.levelText, { color: LEVEL_COLORS[item.level] }]}>{item.level}</Text>
          </View>
          <View style={styles.spotsRow}>
            <Feather name="users" size={13} color={colors.mutedForeground} />
            <Text style={[styles.spots, { color: colors.mutedForeground }]}>{item.spots} spots</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  stylePill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  styleText: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  bookedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  bookedText: {
    fontSize: 11,
    fontWeight: "600",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 3,
  },
  instructor: {
    fontSize: 13,
    marginBottom: 12,
  },
  meta: {
    gap: 5,
    marginBottom: 14,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 13,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  levelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  levelText: {
    fontSize: 12,
    fontWeight: "600",
  },
  spotsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  spots: {
    fontSize: 13,
  },
});
