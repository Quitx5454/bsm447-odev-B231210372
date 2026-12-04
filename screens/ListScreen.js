
import { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListScreen({ navigation }) {
  const [rates, setRates] = useState({});
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchRates() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://api.frankfurter.dev/v1/latest?base=TRY'
      );

      if (!response.ok) {
        throw new Error('Veriler alınamadı');
      }

      const data = await response.json();

      setRates(data.rates);
      setDate(data.date);
    } catch (err) {
      setError('Döviz kurları alınamadı.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRates();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Döviz kurları yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>{error}</Text>
        <Button title="Tekrar dene" onPress={fetchRates} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Döviz Kurları</Text>

      <Text style={styles.date}>Kur tarihi: {date}</Text>

      <Text style={styles.rate}>1 TL = {rates.USD} USD</Text>
      <Text style={styles.rate}>1 TL = {rates.EUR} EUR</Text>
      <Text style={styles.rate}>1 TL = {rates.GBP} GBP</Text>

      <Button
        title="Detay ekranına git"
        color="#087E67"
        onPress={() =>
          navigation.navigate('Detay', {
            currency: 'USD',
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#087E67',
    marginBottom: 20,
  },
  date: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 20,
  },
  rate: {
    fontSize: 18,
    marginBottom: 12,
  },
});
