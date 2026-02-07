import React from "react";
import { Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.copy}>© 2026 NFTGames</Text>

      <View style={styles.links}>
        {["Privacy Policy", "Responsible Gaming", "Sweepstakes Rules", "T&C"].map(
          (item) => (
            <TouchableOpacity key={item}>
              <Text style={styles.link}>{item}</Text>
            </TouchableOpacity>
          )
        )}
      </View>
        
    
      <Text style={styles.support}>
        For Technical Support call{" "}
        <Text style={styles.phone}>+1 404-808-8181</Text>
      </Text>

      <Text
        style={[styles.support, styles.telegram]}
        onPress={() => Linking.openURL("https://t.me/yourtelegram")}
      >
        Click here to contact support via Telegram
      </Text>



    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: "#12283f",
    padding: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  copy: {
    color: "#ccc",
    marginBottom: 8,
  },
  links: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  link: {
    color: "#fff",
    fontSize: 12,
  },
  support: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center", // center text
    marginVertical: 5,
  },
  phone: {
    color: "#fff",
    fontWeight: "bold",
  },
  telegram: {
    color: "#fff",
    // textDecorationLine: "underline",
  },
});
