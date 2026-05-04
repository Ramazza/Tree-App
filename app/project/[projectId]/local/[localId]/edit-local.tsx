import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { getLocalById, updateLocalById } from '@/services/api';

export default function EditLocal() {
  const router = useRouter();
  const { projectId, localId } = useLocalSearchParams();

  const parsedProjectId = Number(projectId);
  const parsedLocalId = Number(localId);

  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadLocal = async () => {
      try {
        const data = await getLocalById(parsedProjectId, parsedLocalId);
        setName(data.name);
      } catch (e) {
        Alert.alert('Erro', 'Falha ao carregar local');
      } finally {
        setLoading(false);
      }
    };

    if (parsedLocalId) loadLocal();
  }, [parsedLocalId]);

  const handleEdit = async () => {
    if (!name.trim()) {
      Alert.alert('Erro', 'Nome é obrigatório');
      return;
    }

    try {
      setSaving(true);

      await updateLocalById(
        parsedProjectId,
        parsedLocalId,
        name
      );

      Alert.alert('Sucesso', 'Local atualizado!');
      router.back();
    } catch (e) {
      Alert.alert('Erro', 'Falha ao atualizar local');
    } finally {
      setSaving(false);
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
      <Text style={styles.title}>Editar Local</Text>

      <TextInput
        placeholder="Nome do local"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TouchableOpacity
        style={[styles.button, saving && styles.disabled]}
        onPress={handleEdit}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? 'Salvando...' : 'Salvar'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
    backgroundColor: '#F5F5F5',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  input: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD',
  },

  button: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  disabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});