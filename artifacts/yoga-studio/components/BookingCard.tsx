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
    Alert.alert(
      "Cancel Booking",
      `Are you sure you want to cancel your spot for "${item.title}" on ${formatClassDate(item.date)} at ${item.time}?`,
      [
        { text: "Keep My Spot", style: "cancel" },
        {
          text: "Yes, Cancel",
          style: "destructive",
          onPress: async () => {
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            cancelBooking(item.id);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Pressable
        onPress={() => router.push(`/class/${item.id}`)}
        style={styles.topRow}
      >
        <View style={[styles.dot, { backgroundColor: colors.primary }]} />
        <View style={styles.info}>
          <Text style={[styles.title, { color: colors.foreground }]}>{item.title}</Text>
          <Text style={[styles.instructor, { color: colors.mutedForeground }]}>
            with {item.instructor}
          </Text>
          <View style={styles.metaRow}>
            <Feather name="calendar" size={12} color={colors.mutedForeground} />
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>
              {formatClassDate(item.date)}
            </Text>
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>·</Text>
            <Feather name="clock" size={12} color={colors.mutedForeground} />
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>{item.time}</Text>
          </View>
        </View>
        <View style={[styles.confirmedBadge, { backgroundColor: colors.primary + "18" }]}>
          <Feather name="check-circle" size={13} color={colors.primary} />
          <Text style={[styles.confirmedText, { color: colors.primary }]}>Booked</Text>
        </View>
      </Pressable>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <Pressable onPress={handleCancel} style={styles.cancelBtn}>
        <Feather name="x-circle" size={15} color={colors.destructive} />
        <Text style={[styles.cancelBtnText, { color: colors.destructive }]}>
          Cancel My Booking
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    overflow: "hidden",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    flexShrink: 0,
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
  confirmedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  confirmedText: {
    fontSize: 12,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
  cancelBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingVertical: 13,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
