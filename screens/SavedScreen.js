
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { getSavedCurrencies } from '../utils/storage';

export default function SavedScreen({ navigation }) {
  const [savedCurrencies, setSavedCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadCurrencies() {
    try {
      setLoading(true);
      setError('');

      const data = await getSavedCurrencies();

      setSavedCurrencies(data);
    } catch (error) {
      setError('Kayıtlı dövizler yüklenemedi.');
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadCurrencies();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Kayıtlar yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>

        <TouchableOpacity onPress={loadCurrencies}>
          <Text style={styles.retry}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Kayıtlı Dövizler
      </Text>

      <Text style={styles.count}>
        {savedCurrencies.length} kayıtlı döviz
      </Text>

      <FlatList
        data={savedCurrencies}
        keyExtractor={(item) => item.currency}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Henüz kayıtlı döviz bulunmuyor.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Detay', {
                currency: item.currency,
                rate: item.rate,
                date: item.date,
              })
            }
          >
            <View style={styles.info}>
              <Text style={styles.currency}>
                {item.currency}
              </Text>

              <Text style={styles.date}>
                Kur tarihi: {item.date}
              </Text>
            </View>

            <Text style={styles.rate}>
              {item.rate.toFixed(4)}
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
  count: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 40,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  currency: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  date: {
    fontSize: 12,
    color: '#777777',
    marginTop: 6,
  },
  rate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#087E67',
  },
  arrow: {
    fontSize: 24,
    color: '#999999',
    marginLeft: 12,
  },
  retry: {
    color: '#087E67',
    marginTop: 12,
    fontSize: 16,
  },
});
