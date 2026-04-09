import React, { useMemo } from "react";
import {
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ClassCard } from "@/components/ClassCard";
import { CLASSES, YogaClass, formatClassDate, getUpcoming } from "@/data/classes";
import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

type Section = {
  title: string;
  data: YogaClass[];
};

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isBooked } = useBookings();

  const sections = useMemo<Section[]>(() => {
    const upcoming = getUpcoming();
    const grouped: Record<string, YogaClass[]> = {};
    for (const c of upcoming) {
      const label = formatClassDate(c.date);
      if (!grouped[label]) grouped[label] = [];
      grouped[label].push(c);
    }
    return Object.entries(grouped).map(([title, data]) => ({ title, data }));
  }, []);

  const flatItems = useMemo(() => {
    const result: Array<{ type: "header"; title: string } | { type: "class"; item: YogaClass }> = [];
    for (const section of sections) {
      result.push({ type: "header", title: section.title });
      for (const item of section.data) {
        result.push({ type: "class", item });
      }
    }
    return result;
  }, [sections]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={flatItems}
        keyExtractor={(item, i) => (item.type === "header" ? `h-${item.title}` : `c-${item.item.id}`)}
        contentContainerStyle={[
          styles.list,
          {
            paddingTop: Platform.OS === "web" ? 67 + 12 : 12,
            paddingBottom: Platform.OS === "web" ? 34 + 80 : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          if (item.type === "header") {
            return (
              <Text style={[styles.sectionHeader, { color: colors.mutedForeground }]}>{item.title}</Text>
            );
          }
          return <ClassCard item={item.item} isBooked={isBooked(item.item.id)} />;
        }}
        ListHeaderComponent={
          <View style={styles.pageHeader}>
            <Image
              source={require("@/assets/images/pookah-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={[styles.pageTitle, { color: colors.foreground }]}>Upcoming Classes</Text>
          </View>
        }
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
    marginBottom: 20,
    paddingTop: 8,
  },
  logo: {
    width: "100%",
    height: 140,
    marginBottom: 12,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginTop: 8,
    marginBottom: 10,
  },
});
