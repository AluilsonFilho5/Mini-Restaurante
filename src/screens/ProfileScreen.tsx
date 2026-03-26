import { View, Text, StyleSheet, Image } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/12225/12225773.png' }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Ana Souza</Text>
      <Text style={styles.subtitle}>Amante de comida 🍔</Text>

      <View style={styles.box}>
        <Text>Pedidos: 10</Text>
        <Text>Favoritos: 6</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5F0',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },

  subtitle: {
    color: '#777',
    marginBottom: 20,
  },

  box: {
    flexDirection: 'row',
    gap: 20,
  },
});