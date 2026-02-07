import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import React, { useRef } from "react";
import {
    Animated,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

type NavItem = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
};

const navItems: NavItem[] = [
  { label: "Home", icon: "home", route: "/home" },
  { label: "Account", icon: "person-circle", route: "/account" },
  { label: "Redeem", icon: "wallet", route: "/redeem" },
  { label: "NFTs", icon: "diamond", route: "/nfts" },
  { label: "Sign Up", icon: "person-add", route: "/signup" },
];

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  const scrollY = useRef(new Animated.Value(0)).current;

  // Animate nav slide based on scroll
  const translateY = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [0, 80], // slide nav down by 80px
    extrapolate: "clamp",
  });

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: Platform.OS !== "web", // disable on web
    }
  );

  return (
    <View style={{ flex: 1 }}>
      <Animated.ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 500 }} // space for nav/footer
      >
        {/* Example scrollable content */}
        <View style={{ height: 1200, backgroundColor: "#eee" }}>
          <Text style={{ padding: 20 }}>
            Scroll down to hide nav, scroll up to show
          </Text>
        </View>

        {/* Footer */}
        <View
          style={{
            height: 100,
            backgroundColor: "#ccc",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 16 }}>Footer Content</Text>
        </View>
      </Animated.ScrollView>

      {/* Bottom navigation */}
      <Animated.View
        style={[
          styles.container,
          { transform: [{ translateY }] }, // slide nav
        ]}
      >
        {navItems.map((item) => {
          const active = pathname === item.route;
          return (
            <TouchableOpacity
              key={item.route}
              style={[styles.item, active && styles.activeItem]}
              onPress={() => router.push(item.route as any)}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={active ? "#0d1f33" : "#f4c35a"}
              />
              <Text style={[styles.label, active && styles.activeLabel]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: -10,
    left: 0,
    right: 0,
    flexDirection: "row",
    backgroundColor: "#0d1f33",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 0,
    borderColor: "#1f3b5a",
    alignItems: "center",
  },
  item: {
    alignItems: "center",
    padding: 1,
  },
  activeItem: {
    backgroundColor: "#f4c35a",
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  label: {
    color: "#f4c35a",
    fontSize: 11,
    marginTop: 4,
  },
  activeLabel: {
    color: "#0d1f33",
    fontWeight: "600",
  },
});
