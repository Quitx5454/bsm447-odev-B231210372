
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>KurCep</Text>
      <Text style={styles.subtitle}>Döviz Çevirici</Text>
      <Text style={styles.description}>
        Türk Lirası ile döviz hesaplama uygulaması
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#087E67',
  },
  subtitle: {
    fontSize: 22,
    color: '#333333',
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    color: '#777777',
    marginTop: 12,
    textAlign: 'center',
  },
});
