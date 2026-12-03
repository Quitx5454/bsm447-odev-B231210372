
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Döviz Kurları</Text>

      <Button
        title="Detay ekranına git"
        color="#087E67"
        onPress={() => navigation.navigate('Detay', {
          currency: 'USD'
        })}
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
});
