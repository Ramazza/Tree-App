import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

import { deleteTreeById, getTreeById } from '@/services/api';

export default function ViewTree() {
  const router = useRouter();
  const { projectId, localId, treeId } = useLocalSearchParams();

  const parsedProjectId = Number(projectId);
  const parsedLocalId = Number(localId);
  const parsedTreeId = Number(treeId);

  const [tree, setTree] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const loadTree = async () => {
        if (!parsedTreeId) return;

        try {
          setLoading(true);
          const data = await getTreeById(
            parsedProjectId,
            parsedLocalId,
            parsedTreeId
          );
          setTree(data);
        } catch (e) {
          console.log('Erro ao buscar a árvore', e);
        } finally {
          setLoading(false);
        }
      };

      loadTree();
    }, [parsedTreeId])
  );

  const handleDelete = async () => {
    try {
      await deleteTreeById(
        parsedProjectId,
        parsedLocalId,
        parsedTreeId
      );

      Alert.alert('Sucesso', 'Árvore deletada!');
      router.back();
    } catch (e) {
      console.log(e);
      Alert.alert('Erro', 'Erro ao deletar árvore');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  if (!tree) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Árvore não encontrada 🌳</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌳 Árvore</Text>

      <View style={styles.card}>
        <Text style={styles.name}>{tree.species}</Text>

        <Text style={styles.description}>
          Altura: {tree.height} m
        </Text>

        <Text style={styles.description}>
          Diâmetro: {tree.diameter} m
        </Text>

        <Text style={styles.description}>
          Status: {tree.status}
        </Text>

        {tree.photoUrl ? (
          <Image
            source={{ uri: tree.photoUrl }}
            style={styles.image}
          />
        ) : null}

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.buttonOutline}
            onPress={() =>
              router.push(
                `/project/${parsedProjectId}/local/${parsedLocalId}/tree/${parsedTreeId}/edit-tree`
              )
            }
          >
            <Text style={styles.buttonOutlineText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonDelete}
            onPress={() => {
              Alert.alert(
                'Confirmar',
                'Deseja excluir esta árvore?',
                [
                  { text: 'Cancelar', style: 'cancel' },
                  {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: handleDelete,
                  },
                ]
              );
            }}
          >
            <Text style={styles.buttonDeleteText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 16,
  },

  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    gap: 12,
    marginBottom: 16,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  description: {
    fontSize: 16,
    color: '#666',
  },

  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },

  buttonOutline: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonOutlineText: {
    color: '#4CAF50',
    fontWeight: '600',
  },

  buttonDelete: {
    flex: 1,
    backgroundColor: '#E53935',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonDeleteText: {
    color: '#FFF',
    fontWeight: '600',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});