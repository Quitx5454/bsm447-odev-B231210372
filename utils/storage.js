
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'savedCurrencies';

export async function getSavedCurrencies() {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export async function saveCurrency(currency) {
  const savedCurrencies = await getSavedCurrencies();

  const alreadyExists = savedCurrencies.some(
    (item) => item.currency === currency.currency
  );

  if (alreadyExists) {
    return false;
  }

  const updatedCurrencies = [
    ...savedCurrencies,
    currency,
  ];

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedCurrencies)
  );

  return true;
}

export async function deleteCurrency(currencyCode) {
  const savedCurrencies = await getSavedCurrencies();

  const updatedCurrencies = savedCurrencies.filter(
    (item) => item.currency !== currencyCode
  );

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedCurrencies)
  );

  return updatedCurrencies;
}
