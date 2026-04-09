import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CLASSES, formatClassDate } from "@/data/classes";
import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "#6aab7f",
  Intermediate: "#e09940",
  Advanced: "#c4704a",
  "All Levels": "#5c7a5f",
};

export default function ClassDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isBooked, bookClass, cancelBooking } = useBookings();
  const [showSuccess, setShowSuccess] = useState(false);

  const yogaClass = CLASSES.find((c) => c.id === id);
  const booked = yogaClass ? isBooked(yogaClass.id) : false;

  const btnScale = useSharedValue(1);
  const btnStyle = useAnimatedStyle(() => ({
    transform: [{ scale: btnScale.value }],
  }));

  const handleBook = useCallback(async () => {
    if (!yogaClass) return;
    btnScale.value = withSpring(0.95, { damping: 15 }, () => {
      btnScale.value = withSpring(1, { damping: 15 });
    });
    if (booked) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      cancelBooking(yogaClass.id);
    } else {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      bookClass(yogaClass.id);
      setShowSuccess(true);
    }
  }, [yogaClass, booked, bookClass, cancelBooking, btnScale]);

  if (!yogaClass) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground }}>Class not found.</Text>
      </View>
    );
  }

  const levelColor = LEVEL_COLORS[yogaClass.level] ?? colors.primary;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: Platform.OS === "web" ? 80 : 0,
            paddingBottom: 120 + bottomPad,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroBanner, { backgroundColor: colors.primary + "15" }]}>
          <View style={[styles.styleChip, { backgroundColor: colors.primary }]}>
            <Text style={[styles.styleChipText, { color: colors.primaryForeground }]}>
              {yogaClass.style}
            </Text>
          </View>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>{yogaClass.title}</Text>
          <Text style={[styles.heroInstructor, { color: colors.mutedForeground }]}>
            with {yogaClass.instructor}
          </Text>
        </View>

        <View style={styles.detailsBlock}>
          <DetailRow icon="calendar" label="Date" value={formatClassDate(yogaClass.date)} colors={colors} />
          <DetailRow icon="clock" label="Time" value={`${yogaClass.time} · ${yogaClass.duration} minutes`} colors={colors} />
          <DetailRow icon="users" label="Spots" value={`${yogaClass.spots} spots available`} colors={colors} />
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Feather name="activity" size={16} color={colors.mutedForeground} />
            </View>
            <Text style={[styles.detailLabel, { color: colors.mutedForeground }]}>Level</Text>
            <View style={[styles.levelBadge, { backgroundColor: levelColor + "22" }]}>
              <Text style={[styles.levelText, { color: levelColor }]}>{yogaClass.level}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.descBlock}>
          <Text style={[styles.descLabel, { color: colors.foreground }]}>About this class</Text>
          <Text style={[styles.desc, { color: colors.mutedForeground }]}>{yogaClass.description}</Text>
        </View>
      </ScrollView>

      {/* Book / Cancel CTA */}
      <View
        style={[
          styles.cta,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: bottomPad > 0 ? bottomPad + 8 : 20,
          },
        ]}
      >
        <Animated.View style={btnStyle}>
          <Pressable
            onPress={handleBook}
            style={[
              styles.bookBtn,
              { backgroundColor: booked ? colors.secondary : colors.accent },
            ]}
          >
            <Feather
              name={booked ? "check-circle" : "bookmark"}
              size={20}
              color={booked ? colors.primary : colors.accentForeground}
            />
            <Text
              style={[
                styles.bookBtnText,
                { color: booked ? colors.primary : colors.accentForeground },
              ]}
            >
              {booked ? "Booking Confirmed" : "Book This Class"}
            </Text>
          </Pressable>
        </Animated.View>
      </View>

      {/* Namaste Success Modal */}
      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSuccess(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowSuccess(false)}
        >
          <Pressable
            style={[styles.modalCard, { backgroundColor: colors.card }]}
            onPress={() => {}}
          >
            <View style={[styles.namasteCircle, { backgroundColor: colors.primary + "18" }]}>
              <Text style={styles.namasteEmoji}>🙏</Text>
            </View>
            <Text style={[styles.namasteTitle, { color: colors.foreground }]}>Namaste!</Text>
            <Text style={[styles.namasteBody, { color: colors.mutedForeground }]}>
              You're all set for{"\n"}
              <Text style={[styles.namasteHighlight, { color: colors.foreground }]}>
                Wednesday with Lauren.
              </Text>
            </Text>
            <Text style={[styles.namasteDetail, { color: colors.mutedForeground }]}>
              {yogaClass.time} · {formatClassDate(yogaClass.date)}
            </Text>
            <Pressable
              onPress={() => setShowSuccess(false)}
              style={[styles.modalBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.modalBtnText, { color: colors.primaryForeground }]}>
                See you on the mat
              </Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function DetailRow({
  icon,
  label,
  value,
  colors,
}: {
  icon: string;
  label: string;
  value: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>
        <Feather name={icon as any} size={16} color={colors.mutedForeground} />
      </View>
      <Text style={[styles.detailLabel, { color: colors.mutedForeground }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: colors.foreground }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  scroll: { paddingHorizontal: 20 },
  heroBanner: {
    borderRadius: 20,
    padding: 24,
    marginVertical: 16,
    alignItems: "flex-start",
    gap: 6,
  },
  styleChip: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 4,
  },
  styleChipText: { fontSize: 12, fontWeight: "700", letterSpacing: 0.4 },
  heroTitle: { fontSize: 30, fontWeight: "800", letterSpacing: -0.5 },
  heroInstructor: { fontSize: 15 },
  detailsBlock: { gap: 16, marginBottom: 20 },
  detailRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  detailIcon: { width: 28 },
  detailLabel: { fontSize: 14, width: 52 },
  detailValue: { fontSize: 14, fontWeight: "600", flex: 1 },
  levelBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  levelText: { fontSize: 13, fontWeight: "600" },
  divider: { height: 1, marginBottom: 20 },
  descBlock: { gap: 10 },
  descLabel: { fontSize: 17, fontWeight: "700" },
  desc: { fontSize: 15, lineHeight: 23 },
  cta: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  bookBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 16,
  },
  bookBtnText: { fontSize: 16, fontWeight: "700" },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },
  modalCard: {
    width: "100%",
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  namasteCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  namasteEmoji: { fontSize: 34 },
  namasteTitle: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  namasteBody: {
    fontSize: 17,
    textAlign: "center",
    lineHeight: 26,
    marginTop: 2,
  },
  namasteHighlight: {
    fontWeight: "700",
  },
  namasteDetail: {
    fontSize: 13,
    marginTop: 2,
    marginBottom: 8,
  },
  modalBtn: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 6,
  },
  modalBtnText: { fontSize: 16, fontWeight: "700" },
});
