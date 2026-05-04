import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import AddButton from '@/components/AddButton';
import LocalList from '@/components/locals/LocalList';
import { deleteProjectById, getProjectById } from '@/services/api';

export default function ViewProject() {
  const router = useRouter();
  const { projectId } = useLocalSearchParams();

  const parsedProjectId = Number(projectId);

  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const loadProject = async () => {
        if (!parsedProjectId) return;

        try {
          setLoading(true);
          const data = await getProjectById(parsedProjectId);
          setProject(data);
        } catch {
          console.log('Erro ao buscar o projeto');
        } finally {
          setLoading(false);
        }
      };

      loadProject();
    }, [parsedProjectId])
  );

  const handleDelete = async () => {
    try {
      await deleteProjectById(parsedProjectId);
      Alert.alert('Sucesso', 'Projeto deletado!');
      router.back();
    } catch (e) {
      console.log(e);
      Alert.alert('Erro', 'Erro ao deletar projeto');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📁 Projeto</Text>

      <View style={styles.card}>
        <Text style={styles.name}>{project?.name}</Text>
        <Text style={styles.description}>{project?.description}</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.buttonOutline}
            onPress={() =>
              router.push(`/project/${parsedProjectId}/edit-project`)
            }
          >
            <Text style={styles.buttonOutlineText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonDelete}
            onPress={() => {
              Alert.alert('Confirmar', 'Tem certeza que deseja excluir?', [
                { text: 'Cancelar', style: 'cancel' },
                {
                  text: 'Excluir',
                  style: 'destructive',
                  onPress: handleDelete,
                },
              ]);
            }}
          >
            <Text style={styles.buttonDeleteText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>

      <LocalList projectId={parsedProjectId} />

      <AddButton route={`/project/${projectId}/local/create-local`}/>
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
});