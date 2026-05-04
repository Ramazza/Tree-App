import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { getLocals } from '@/services/api';

type Props = {
  projectId: number;
};

export default function LocalList({ projectId }: Props) {
  const router = useRouter();
  const [locals, setLocals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLocals = async () => {
      try {
        setLoading(true);
        const data = await getLocals(projectId);
        setLocals(data);
      } catch (e) {
        console.log('Erro ao buscar locais:', e);
      } finally {
        setLoading(false);
      }
    };

    if (projectId) {
      loadLocals();
    }
  }, [projectId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <FlatList
      data={locals}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ gap: 12 }}
      ListEmptyComponent={
        <Text style={styles.empty}>Nenhum local encontrado</Text>
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() =>
            router.push(`/project/${projectId}/local/${item.id}`)
          }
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
  center: {
    paddingVertical: 20,
    alignItems: 'center',
  },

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

  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 10,
  },
});