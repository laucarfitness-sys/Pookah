import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { YogaClass, formatClassDate } from "@/data/classes";
import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

type Props = {
  item: YogaClass;
};

export function BookingCard({ item }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { cancelBooking } = useBookings();

  const handleCancel = () => {
    Alert.alert("Cancel Booking", `Remove your booking for "${item.title}"?`, [
      { text: "Keep It", style: "cancel" },
      {
        text: "Cancel Booking",
        style: "destructive",
        onPress: async () => {
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          cancelBooking(item.id);
        },
      },
    ]);
  };

  return (
    <Pressable
      onPress={() => router.push(`/class/${item.id}`)}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={styles.left}>
        <View style={[styles.dot, { backgroundColor: colors.primary }]} />
        <View style={styles.info}>
          <Text style={[styles.title, { color: colors.foreground }]}>{item.title}</Text>
          <Text style={[styles.instructor, { color: colors.mutedForeground }]}>with {item.instructor}</Text>
          <View style={styles.metaRow}>
            <Feather name="calendar" size={12} color={colors.mutedForeground} />
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>{formatClassDate(item.date)}</Text>
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>·</Text>
            <Feather name="clock" size={12} color={colors.mutedForeground} />
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>{item.time}</Text>
          </View>
        </View>
      </View>
      <Pressable onPress={handleCancel} hitSlop={12} style={styles.cancelBtn}>
        <Feather name="x" size={18} color={colors.mutedForeground} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
  },
  instructor: {
    fontSize: 13,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 4,
  },
  meta: {
    fontSize: 12,
  },
  cancelBtn: {
    padding: 4,
  },
});
