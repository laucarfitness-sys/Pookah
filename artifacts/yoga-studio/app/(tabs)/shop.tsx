import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Image,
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

import { MERCH, MerchSize } from "@/data/merch";
import { useColors } from "@/hooks/useColors";

type OrderState = "idle" | "selecting" | "confirmed";

export default function ShopScreen() {
  const colors = useColors();
  const [selectedSize, setSelectedSize] = useState<MerchSize | null>(null);
  const [orderState, setOrderState] = useState<OrderState>("idle");

  const btnScale = useSharedValue(1);
  const btnStyle = useAnimatedStyle(() => ({
    transform: [{ scale: btnScale.value }],
  }));

  const item = MERCH[0];

  const handleOrder = async () => {
    if (!selectedSize) {
      setOrderState("selecting");
      return;
    }
    btnScale.value = withSpring(0.95, { damping: 15 }, () => {
      btnScale.value = withSpring(1, { damping: 15 });
    });
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setOrderState("confirmed");
  };

  const handleReset = () => {
    setSelectedSize(null);
    setOrderState("idle");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.scroll,
        {
          paddingTop: Platform.OS === "web" ? 67 + 16 : 16,
          paddingBottom: Platform.OS === "web" ? 34 + 40 : 60,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.pageHeader}>
        <Text style={[styles.pageTitle, { color: colors.foreground }]}>Shop</Text>
        <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>Pookah Yoga Merch</Text>
      </View>

      {/* Product Image */}
      <View style={[styles.imageContainer, { backgroundColor: colors.muted }]}>
        <Image source={item.image} style={styles.productImage} resizeMode="cover" />
      </View>

      {/* Product Info */}
      <View style={styles.infoBlock}>
        <View style={styles.nameRow}>
          <Text style={[styles.productName, { color: colors.foreground }]}>{item.name}</Text>
          <Text style={[styles.price, { color: colors.accent }]}>£{item.price}</Text>
        </View>
        <Text style={[styles.description, { color: colors.mutedForeground }]}>{item.description}</Text>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      {/* Size Selector */}
      <View style={styles.sizeBlock}>
        <Text style={[styles.sizeLabel, { color: colors.foreground }]}>
          Select Size
          {orderState === "selecting" && !selectedSize && (
            <Text style={{ color: colors.destructive }}> — please choose a size</Text>
          )}
        </Text>
        <View style={styles.sizeGrid}>
          {item.sizes.map((size) => {
            const isSelected = selectedSize === size;
            return (
              <Pressable
                key={size}
                onPress={() => {
                  setSelectedSize(size);
                  setOrderState("idle");
                }}
                style={[
                  styles.sizeBtn,
                  {
                    backgroundColor: isSelected ? colors.foreground : colors.card,
                    borderColor: isSelected ? colors.foreground : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.sizeBtnText,
                    { color: isSelected ? colors.card : colors.foreground },
                  ]}
                >
                  {size}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      {/* Order Button / Confirmation */}
      {orderState === "confirmed" ? (
        <View style={[styles.confirmation, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "40" }]}>
          <Feather name="check-circle" size={28} color={colors.primary} />
          <Text style={[styles.confirmTitle, { color: colors.foreground }]}>Order Received!</Text>
          <Text style={[styles.confirmText, { color: colors.mutedForeground }]}>
            Thanks for your interest in a size {selectedSize}. Lauren will be in touch to confirm your order.
          </Text>
          <Pressable onPress={handleReset} style={styles.resetBtn}>
            <Text style={[styles.resetText, { color: colors.mutedForeground }]}>Order another</Text>
          </Pressable>
        </View>
      ) : (
        <Animated.View style={btnStyle}>
          <Pressable
            onPress={handleOrder}
            style={[styles.orderBtn, { backgroundColor: colors.accent }]}
          >
            <Feather name="shopping-bag" size={20} color={colors.accentForeground} />
            <Text style={[styles.orderBtnText, { color: colors.accentForeground }]}>Order Now</Text>
          </Pressable>
        </Animated.View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 20,
  },
  pageHeader: {
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  imageContainer: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
  },
  productImage: {
    width: "100%",
    height: 360,
  },
  infoBlock: {
    gap: 10,
    marginBottom: 20,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  productName: {
    fontSize: 22,
    fontWeight: "700",
    flex: 1,
  },
  price: {
    fontSize: 22,
    fontWeight: "800",
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
  },
  divider: {
    height: 1,
    marginBottom: 20,
  },
  sizeBlock: {
    marginBottom: 20,
    gap: 14,
  },
  sizeLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  sizeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  sizeBtn: {
    width: 60,
    height: 44,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  sizeBtnText: {
    fontSize: 14,
    fontWeight: "600",
  },
  orderBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 16,
  },
  orderBtnText: {
    fontSize: 16,
    fontWeight: "700",
  },
  confirmation: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    alignItems: "center",
    gap: 8,
  },
  confirmTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 4,
  },
  confirmText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  resetBtn: {
    marginTop: 8,
    padding: 8,
  },
  resetText: {
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
