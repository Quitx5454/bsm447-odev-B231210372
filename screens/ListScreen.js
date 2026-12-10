
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';

export default function ListScreen({ navigation }) {
  const [rates, setRates] = useState({});
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [amount, setAmount] = useState('1');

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
      <View style={styles.center}>
        <Text>Döviz kurları yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
        <Button title="Tekrar dene" onPress={fetchRates} />
      </View>
    );
  }

  const currencyList = Object.entries(rates);

  const filteredList = currencyList.filter((item) =>
    item[0].toLowerCase().includes(
      search.trim().toLowerCase()
    )
  );

  const numericAmount = Number(amount.replace(',', '.'));

  const isValidAmount =
    amount.trim() !== '' &&
    Number.isFinite(numericAmount) &&
    numericAmount >= 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Güncel Döviz Kurları</Text>

      <Text style={styles.date}>Kur tarihi: {date}</Text>

      <Text style={styles.label}>TL miktarı</Text>

      <TextInput
        style={styles.amountInput}
        placeholder="TL miktarı giriniz"
        placeholderTextColor="#999999"
        value={amount}
        onChangeText={setAmount}
        keyboardType="decimal-pad"
      />

      {!isValidAmount && (
        <Text style={styles.errorText}>
          Geçerli bir miktar giriniz.
        </Text>
      )}

      <TextInput
        style={styles.searchInput}
        placeholder="Döviz ara (USD, EUR...)"
        placeholderTextColor="#999999"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        autoCapitalize="characters"
      />

      <FlatList
        data={filteredList}
        keyExtractor={(item) => item[0]}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Aramanıza uygun döviz bulunamadı.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Detay', {
                currency: item[0],
                rate: item[1],
                date: date,
              })
            }
          >
            <Text style={styles.currency}>{item[0]}</Text>

            <Text style={styles.rate}>
              {isValidAmount
                ? (numericAmount * item[1]).toFixed(2)
                : '—'}
            </Text>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 16,
  },
  center: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#087E67',
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  amountInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#087E67',
    borderRadius: 10,
    padding: 14,
    fontSize: 20,
    color: '#333333',
    marginBottom: 12,
  },
  errorText: {
    color: '#CC3333',
    fontSize: 13,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    color: '#333333',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 24,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  currency: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  rate: {
    fontSize: 16,
    color: '#087E67',
    fontWeight: 'bold',
  },
  arrow: {
    fontSize: 24,
    color: '#999999',
    marginLeft: 12,
  },
});
