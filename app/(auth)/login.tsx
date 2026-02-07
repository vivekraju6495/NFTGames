import { Feather, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';


export default function LoginScreen() {
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  return (
    <ScrollView contentContainerStyle={[styles.container, { flexGrow: 1 }]}>
      {/* LOGIN CARD */}
      <View style={styles.card}>
        {/* HEADER ROW */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>Login</Text>

          <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
            <Text style={styles.signupLink}>Sign up</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* phone number */}
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          placeholder="+1 ___ ___-____"
          placeholderTextColor="#8E8E8E"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          style={[styles.input, { borderWidth: 1, borderColor: '#3E2E6E', borderRadius: 8, paddingHorizontal: 12, marginBottom: 20 }]}
        />

        {/* PASSWORD FIELD */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Enter password"
            placeholderTextColor="#8E8E8E"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
          <Feather name="lock" size={20} color="#B8B8D2" />
        </View>



        {/* LOGIN BUTTON */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* FORGOT PASSWORD */}
        <TouchableOpacity>
          <Text style={styles.forgotText}>
            Forgot your password? Resend
          </Text>
        </TouchableOpacity>
      </View>


      {/* INFO CARD */}
      <View style={styles.infoCard}>
        <Text style={styles.brand}>NFTGames</Text>
        <InfoItem
          title="Max Payout $400 a Day"
          desc="Sweepstakes rules apply · Free to play"
          icon={<FontAwesome name="credit-card" size={20} color="#FFF" />}
        />
        <InfoItem
          title="Automatic Withdrawal"
          desc="99.5% payout approved instantly"
          icon={<MaterialIcons name="check-circle" size={20} color="#FFF" />}
        />
        <InfoItem
          title="Provably Fair"
          desc="100% game results can be verified"
          icon={<FontAwesome name="star" size={20} color="#FFF" />}
        />
      </View>
    </ScrollView>
  );
}

/* SMALL REUSABLE ITEM */
function InfoItem({ title, desc, icon }: { title: string; desc: string; icon: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
      {icon}
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoDesc}>{desc}</Text>
      </View>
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
    marginBottom: 10,
    marginTop:35,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
  },
  signupLink: {
    color: '#7C5CFF',
    fontSize: 14,
    fontWeight: '500',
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
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3E2E6E',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    color: '#FFF',
  },
  button: {
    backgroundColor: '#6C47FF',
    padding: 14,
    borderRadius: 10,
  },
  buttonText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '600',
  },
  forgotText: {
    color: '#FFF',
    textAlign: 'center',
    marginTop: 16,
    fontSize: 14,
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
