import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { getTrees } from '@/services/api';

type Props = {
  projectId: number;
  localId: number;
};

export default function TreeList({ projectId, localId }: Props) {
  const router = useRouter();

  const [trees, setTrees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTrees = async () => {
    try {
      setLoading(true);
      const data = await getTrees(projectId, localId);
      setTrees(data);
    } catch (e) {
      console.log('Erro ao buscar árvores:', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (projectId && localId) {
        loadTrees();
      }
    }, [projectId, localId])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <FlatList
      data={trees}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ gap: 12 }}
      ListEmptyComponent={
        <Text style={styles.empty}>Nenhuma árvore encontrada</Text>
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() =>
            router.push(
              `/project/${projectId}/local/${localId}/tree/${item.id}`
            )
          }
        >
          <View style={styles.card}>
            <Text style={styles.name}>{item.species}</Text>
            <Text style={styles.description}>{item.status}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 14,
    elevation: 3,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },

  center: {
    paddingVertical: 20,
    alignItems: 'center',
  },

  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 10,
  },
});