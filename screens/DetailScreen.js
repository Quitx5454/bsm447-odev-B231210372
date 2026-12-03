
import { View, Text, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { currency } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Döviz Detayı</Text>
      <Text style={styles.currency}>{currency}</Text>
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
  },
  currency: {
    fontSize: 20,
    marginTop: 12,
  },
});
