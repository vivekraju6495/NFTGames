import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function NFTHeader() {
  const router = useRouter();

  return (
    <View style={styles.headerNav}>
    <TouchableOpacity
        onPress={() => router.push("/home")}
        style={styles.logoContainer}
        >
        <Image
            source={require("../assets/images/header-logo.png")}
            style={styles.logo}
            resizeMode="contain"
        />
    </TouchableOpacity>

    <View style={styles.actions}>
        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={styles.signup}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.login}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
    headerNav: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between", // THIS is key
        backgroundColor: "#0d1f33",
        paddingVertical: 12,
        paddingHorizontal: 16, // balanced spacing
      
    },
    logoContainer: {
        flexShrink: 1,
        marginLeft: 0,
        paddingLeft: 0,
    },
    logo: {
        width: 90, // try smaller width
        height: 40,
        maxWidth: "100%",
    },

     actions: {
        flexDirection: "row",
        alignItems: "center",
    },
    signup: {
        color: "#fff",
        borderWidth: 1,
        borderColor: "#fff",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginRight: 8,
    },
    login: {
        backgroundColor: "#f4c35a",
        color: "#000",
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 16,
        fontWeight: "600",
    },
});
