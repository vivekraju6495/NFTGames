import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { JSX } from "react";
import {
    FlatList,
    Image,
    ListRenderItem,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomNav from "../../components/BottomNav";
import Footer from "../../components/Footer";

type Game = {
  id: string;
  name: string;
  image: any;
};

const gameImages = {
  thunder: require("../../assets/images/games/7thunder.jpg"),
  bdragon: require("../../assets/images/games/big-dragon.png"),
  mamba: require("../../assets/images/games/black-mamba.jpg"),
  dragon: require("../../assets/images/games/blue-dragon.png"),
  fire: require("../../assets/images/games/fire-phoenix.jpeg"),
  fortune: require("../../assets/images/games/fortune2go.png"),
};

const GAMES: Game[] = [
  { id: "1", name: "Fire Phoenix", image: gameImages.fire },
  { id: "2", name: "Fortune 2Go", image: gameImages.fortune },
  { id: "3", name: "Black Mamba", image: gameImages.mamba },
  { id: "4", name: "Blue Dragon", image: gameImages.dragon },
  { id: "5", name: "Big Dragon", image: gameImages.bdragon },
  { id: "6", name: "7 Thunder", image: gameImages.thunder },
];

type InfoItemProps = {
  title: string;
  desc: string;
};

const InfoItem = ({ title, desc }: InfoItemProps): JSX.Element => (
  <View style={styles.infoItem}>
    <Text style={styles.infoTitle}>{title}</Text>
    <Text style={styles.infoDesc}>{desc}</Text>
  </View>
);

export default function HomeScreen(): JSX.Element {
  const renderItem: ListRenderItem<Game> = ({ item }) => (
    <TouchableOpacity style={styles.gameCard}>
      {/* <Image source={{ uri: item.image }} style={styles.gameImage} /> */}
      <Image source={item.image} style={styles.gameImage} />
      <Text style={styles.gameText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        {/* <View style={styles.header}>
          <Text style={styles.logo}>NFTGames</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.signupBtn}
              onPress={() => router.push("/signup")}
            >
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.loginBtn}
              onPress={() => router.push("/login")}
            >
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View> */}

        {/* Hero */}
        <LinearGradient colors={["#2d5f8b", "#163654"]} style={styles.hero}>
          <Text style={styles.heroTitle}>The Premier NFT Marketplace</Text>
          <Text style={styles.heroSubtitle}>
            2,000+ Limited NFTs in Circulation
          </Text>
          <TouchableOpacity style={styles.heroBtn}>
            <Text style={styles.heroBtnText}>Explore Now</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Games */}
        <View style={styles.gamesSection}>
          <Text style={styles.sectionTitle}>Top Free to Play Games</Text>

          <FlatList
            data={GAMES}
            numColumns={3}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.grid}
            scrollEnabled={false}
          />

          <TouchableOpacity style={styles.playBtn}>
            <Text style={styles.playBtnText} onPress={() => router.push("/signup")}>Sign Up To Play</Text>
          </TouchableOpacity>

          {/* Info Card */}
          <View style={styles.infoCard}>
            <Text style={styles.brand}>NFTGames</Text>

            <InfoItem
              title="⚡ Instant Withdrawals"
              desc="99.5% approved instantly — no waiting, no hassle."
            />
            <InfoItem
              title="💰 Max Payout $400 Daily"
              desc="Win and withdraw daily."
            />
            <InfoItem
              title="🔒 Secure & Verified"
              desc="Your account and wallet are fully encrypted and protected."
            />
            <InfoItem
              title="🧠 100% API Driven"
              desc="Seamless connection between games, wallet, and payouts."
            />
            <InfoItem
              title="🎮 Free to Play"
              desc="Join risk-free and earn entries toward real rewards."
            />
            <InfoItem
              title="🌍 Global Access"
              desc="Play anytime, anywhere — desktop or mobile."
            />
          </View>
        </View>
         <Footer />
      </ScrollView>
        <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#12283f",
  },

  scrollContent: {
    paddingBottom: 80, // 👈 space for BottomNav (70 height + margin)
  },
  
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
    backgroundColor: "#0d1f33",
  },

  logotext: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#f4c35a",
  },

  headerActions: {
    flexDirection: "row",
  },

  signupBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },

  signupText: {
    color: "#fff",
  },

  loginBtn: {
    backgroundColor: "#f4c35a",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },

  loginText: {
    color: "#000",
    fontWeight: "600",
  },

  hero: {
    paddingVertical: 50,
    alignItems: "center",
  },

  heroTitle: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "bold",
  },

  heroSubtitle: {
    marginTop: 8,
    color: "#ddd",
  },

  heroBtn: {
    marginTop: 16,
    backgroundColor: "#f4c35a",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },

  heroBtnText: {
    color: "#000",
    fontWeight: "bold",
  },

  gamesSection: {
    padding: 16,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },

  grid: {
    alignItems: "center",
  },

  gameCard: {
    backgroundColor: "#1c3552",
    width: 100,
    height: 120,
    margin: 8,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },

  gameImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginBottom: 6,
  },

  gameText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 12,
  },

  playBtn: {
    marginTop: 20,
    borderWidth: 2,
    borderColor: "#f4c35a",
    paddingVertical: 10,
    borderRadius: 22,
    alignSelf: "center",
    paddingHorizontal: 30,
  },

  playBtnText: {
    color: "#f4c35a",
    fontWeight: "bold",
  },

  infoCard: {
    marginTop: 30,
    backgroundColor: "#0d1f33",
    padding: 16,
    borderRadius: 14,
  },

  brand: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#f4c35a",
    textAlign: "center",
    marginBottom: 12,
  },

  infoItem: {
    marginBottom: 10,
  },

  infoTitle: {
    color: "#fff",
    fontWeight: "600",
  },

  infoDesc: {
    color: "#bbb",
    fontSize: 12,
    marginTop: 2,
  },
});
