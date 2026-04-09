import { Feather } from "@expo/vector-icons";
import React, { useMemo } from "react";
import { FlatList, Platform, StyleSheet, Text, View } from "react-native";

import { BookingCard } from "@/components/BookingCard";
import { CLASSES } from "@/data/classes";
import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

export default function ProfileScreen() {
  const colors = useColors();
  const { bookedIds } = useBookings();

  const bookedClasses = useMemo(
    () => CLASSES.filter((c) => bookedIds.includes(c.id)),
    [bookedIds]
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={bookedClasses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          {
            paddingTop: Platform.OS === "web" ? 67 + 12 : 12,
            paddingBottom: Platform.OS === "web" ? 34 + 80 : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.pageHeader}>
            <View style={[styles.avatarCircle, { backgroundColor: colors.primary }]}>
              <Feather name="user" size={28} color={colors.primaryForeground} />
            </View>
            <Text style={[styles.pageTitle, { color: colors.foreground }]}>My Bookings</Text>
            <Text style={[styles.count, { color: colors.mutedForeground }]}>
              {bookedClasses.length} class{bookedClasses.length !== 1 ? "es" : ""} booked
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="calendar" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No bookings yet</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Browse upcoming classes and tap Book to reserve your spot.
            </Text>
          </View>
        }
        renderItem={({ item }) => <BookingCard item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingHorizontal: 20,
  },
  pageHeader: {
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 28,
    gap: 6,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  count: {
    fontSize: 14,
  },
  empty: {
    alignItems: "center",
    gap: 10,
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});
