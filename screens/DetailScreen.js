
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';

import {
  getSavedCurrencies,
  saveCurrency,
  deleteCurrency,
} from '../utils/storage';

export default function DetailScreen({ route }) {
  const { currency, rate, date } = route.params;

  const [isSaved, setIsSaved] = useState(false);
  const [busy, setBusy] = useState(true);
  const [storageError, setStorageError] = useState(false);

  const amounts = [1, 10, 100, 1000];

  async function checkSaved() {
    try {
      setBusy(true);
      setStorageError(false);

      const data = await getSavedCurrencies();

      setIsSaved(
        data.some((item) => item.currency === currency)
      );
    } catch (error) {
      setStorageError(true);
      Alert.alert('Hata', 'Kayıtlar kontrol edilemedi.');
    } finally {
      setBusy(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      checkSaved();
    }, [currency])
  );

  async function handleSave() {
    try {
      setBusy(true);

      await saveCurrency({
        currency,
        rate,
        date,
      });

      setIsSaved(true);

      Alert.alert('Başarılı', `${currency} kaydedildi.`);
    } catch (error) {
      Alert.alert('Hata', 'Döviz kaydedilemedi.');
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    try {
      setBusy(true);

      await deleteCurrency(currency);

      setIsSaved(false);
    } catch (error) {
      Alert.alert('Hata', 'Döviz silinemedi.');
    } finally {
      setBusy(false);
    }
  }

  function confirmDelete() {
    Alert.alert(
      'Dövizi Sil',
      `${currency} kaydını silmek istediğinize emin misiniz?`,
      [
        {
          text: 'Vazgeç',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: handleDelete,
        },
      ],
      { cancelable: true }
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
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

      <TouchableOpacity
        style={[
          styles.button,
          isSaved ? styles.deleteButton : styles.saveButton,
          busy && styles.disabledButton,
        ]}
        onPress={
          storageError
            ? checkSaved
            : isSaved
              ? confirmDelete
              : handleSave
        }
        disabled={busy}
      >
        <Text
          style={[
            styles.buttonText,
            isSaved && styles.deleteText,
          ]}
        >
          {busy
            ? 'Bekleyiniz...'
            : storageError
              ? 'Tekrar dene'
              : isSaved
                ? 'Kaydedilenlerden Çıkar'
                : 'Dövizi Kaydet'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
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
  button: {
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  saveButton: {
    backgroundColor: '#087E67',
  },
  deleteButton: {
    backgroundColor: '#FDECEC',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  deleteText: {
    color: '#CC3333',
  },
});
