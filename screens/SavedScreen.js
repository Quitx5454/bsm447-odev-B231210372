
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';

import {
  getSavedCurrencies,
  deleteCurrency,
} from '../utils/storage';

export default function SavedScreen({ navigation }) {
  const [savedCurrencies, setSavedCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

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

  async function handleDelete(currencyCode) {
    try {
      setDeleting(true);

      const updatedCurrencies = await deleteCurrency(
        currencyCode
      );

      setSavedCurrencies(updatedCurrencies);
    } catch (error) {
      Alert.alert(
        'Hata',
        'Döviz silinemedi.'
      );
    } finally {
      setDeleting(false);
    }
  }

  function confirmDelete(currencyCode) {
    Alert.alert(
      'Dövizi Sil',
      `${currencyCode} kaydını silmek istediğinize emin misiniz?`,
      [
        {
          text: 'Vazgeç',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => handleDelete(currencyCode),
        },
      ],
      { cancelable: true }
    );
  }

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
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.details}
              disabled={deleting}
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
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              disabled={deleting}
              onPress={() => confirmDelete(item.currency)}
            >
              <Text style={styles.deleteText}>Sil</Text>
            </TouchableOpacity>
          </View>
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
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  details: {
    flex: 1,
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
  deleteButton: {
    backgroundColor: '#FDECEC',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 12,
  },
  deleteText: {
    color: '#CC3333',
    fontSize: 14,
    fontWeight: 'bold',
  },
  retry: {
    color: '#087E67',
    marginTop: 12,
    fontSize: 16,
  },
});
