import { useRouter } from 'expo-router';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  projects: any[];
};

export default function ProjectList({ projects }: Props) {
  const router = useRouter();

  return (
    <FlatList
      data={projects}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ gap: 12 }}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => router.push(`/project/${item.id}`)}
        >
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 14,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#2E7D32",
  },

  description: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
});