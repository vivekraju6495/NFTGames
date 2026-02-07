import ExpoCheckbox from 'expo-checkbox';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SignupScreen() {
  const [phone, setPhone] = useState('');
  const [isAdult, setIsAdult] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const isDisabled = !isAdult || !acceptTerms || phone.length < 6;

  const handleSignup = () => {
    // navigate to login page and pass the phone number
    router.push({
      pathname: '/login',
      params: { phone }, // passing phone
    });
  };


  return (
    <ScrollView contentContainerStyle={[styles.container, { flexGrow: 1 }]}>
      {/* SIGNUP CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>Sign up</Text>
        <View style={styles.divider} />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          placeholder="+1 ___ ___-____"
          placeholderTextColor="#8E8E8E"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          style={styles.input}
        />

        {/* Promo code */}
      <TextInput
        placeholder="Promo Code"
        placeholderTextColor="#aaa"
        style={styles.input}
      />

        {/* CHECKBOX 1 */}
        <View style={styles.checkboxRow}>
          <ExpoCheckbox value={isAdult} onValueChange={setIsAdult} />
          <Text style={styles.checkboxText}>
            I am at least 18 years old and not a resident of the restricted states.
          </Text>
        </View>

        {/* CHECKBOX 2 */}
        <View style={styles.checkboxRow}>
          <ExpoCheckbox value={acceptTerms} onValueChange={setAcceptTerms} />
          <Text style={styles.checkboxText}>
            I accept the{' '}
            <Text
              style={styles.link}
              onPress={() => Linking.openURL('https://spk2go.com/terms')}
            >
              NFTGames Terms of Use
            </Text>{' '}
            and{' '}
            <Text
              style={styles.link}
              onPress={() => Linking.openURL('https://spk2go.com/privacy')}
            >
              Privacy Policy
            </Text>
          </Text>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={[styles.button, isDisabled && styles.buttonDisabled]}
          disabled={isDisabled} onPress={handleSignup}
        >
        <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      {/* INFO CARD */}
      <View style={styles.infoCard}>
        <Text style={styles.brand}>NFTGames</Text>

        <InfoItem title="⚡ Instant Withdrawals" desc="99.5% approved instantly — no waiting, no hassle." />
        <InfoItem title="💰 Max Payout $400 Daily" desc="Win and withdraw daily." />
        <InfoItem title="🔒 Secure & Verified" desc="Your account and wallet are fully encrypted and protected." />
        <InfoItem title="🧠 100% API Driven" desc="Seamless connection between games, wallet, and payouts." />
        <InfoItem title="🎮 Free to Play" desc="Join risk-free and earn entries toward real rewards." />
        <InfoItem title="🌍 Global Access" desc="Play anytime, anywhere — desktop or mobile." />
      </View>
    </ScrollView>
  );
}

/* SMALL REUSABLE ITEM */
function InfoItem({ title, desc }: { title: string; desc: string }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoDesc}>{desc}</Text>
    </View>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#1E1B2E', // your dark background
    flexGrow: 1, // ensures ScrollView fills the screen
  },
  card: {
    backgroundColor: '#2C1F4A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    marginTop:24,
  },
  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#3E2E6E',
    marginVertical: 14,
  },
  label: {
    color: '#B8B8D2',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#3E2E6E',
    borderRadius: 8,
    padding: 12,
    color: '#FFF',
    marginBottom: 16,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 10,
  },
  checkboxText: {
    color: '#FFF',
    flex: 1,
    fontSize: 14,
  },
  link: {
    color: '#7C5CFF',
  },
  button: {
    backgroundColor: '#6C47FF',
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#151222',
    borderRadius: 16,
    padding: 20,
  },
  brand: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  infoTitle: {
    color: '#FFF',
    fontWeight: '600',
  },
  infoDesc: {
    color: '#B8B8D2',
    fontSize: 13,
  },
});
