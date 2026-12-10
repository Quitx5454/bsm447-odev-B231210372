
import { View, Text, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { currency, rate, date } = route.params;

  const amounts = [1, 10, 100, 1000];

  return (
    <View style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.currency}>{currency}</Text>

        <Text style={styles.rate}>
          1 TL = {rate.toFixed(4)} {currency}
        </Text>

        <Text style={styles.date}>
          Kur tarihi: {date}
        </Text>
      </View>

      <Text style={styles.title}>
        Örnek dönüşümler
      </Text>

      {amounts.map((amount) => (
        <View key={amount} style={styles.card}>
          <Text style={styles.amount}>
            {amount} TL
          </Text>

          <Text style={styles.result}>
            {(amount * rate).toFixed(2)} {currency}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 16,
  },
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  currency: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#087E67',
    marginBottom: 12,
  },
  rate: {
    fontSize: 18,
    color: '#333333',
    marginBottom: 12,
  },
  date: {
    fontSize: 14,
    color: '#777777',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  result: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#087E67',
  },
});
