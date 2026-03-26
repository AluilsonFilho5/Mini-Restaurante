import { View, Text, StyleSheet, Image } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { MENU } from '../data/menu';

export default function MenuDetailScreen() {
  const route: any = useRoute();

  const item = MENU.find(
    (i) => i.id === route.params.itemId
  );

  if (!item) return <Text>Item não encontrado</Text>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>R$ {item.price}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF5F0' },

  image: {
    width: '100%',
    height: 250,
  },

  card: {
    backgroundColor: '#FFF',
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  price: {
    fontSize: 20,
    color: '#E53935',
    marginVertical: 10,
    fontWeight: 'bold',
  },

  description: {
    fontSize: 16,
    color: '#555',
  },
});