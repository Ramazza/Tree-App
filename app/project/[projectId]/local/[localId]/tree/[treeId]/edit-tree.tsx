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

import { getTreeById, updateTreeById } from '@/services/api';

export default function EditTree() {
  const router = useRouter();
  const { projectId, localId, treeId } = useLocalSearchParams();

  const parsedProjectId = Number(projectId);
  const parsedLocalId = Number(localId);
  const parsedTreeId = Number(treeId);
  
  const [species, setSpecies] = useState('');
  const [height, setHeight] = useState('');
  const [diameter, setDiameter] = useState('');
  const [status, setStatus] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const parsedHeight = height ? Number(height) : 0;
  const parsedDiameter = diameter ? Number(diameter) : 0;

  useEffect(() => {
    const loadTree = async () => {
      try {
        const data = await getTreeById(
          parsedProjectId,
          parsedLocalId,
          parsedTreeId
        );

        setSpecies(data.species);
        setHeight(String(data.height ?? ''));
        setDiameter(String(data.diameter ?? ''));
        setStatus(data.status);
        setPhotoUrl(data.photoUrl ?? '');
      } catch (e) {
        Alert.alert('Erro', 'Falha ao carregar árvore');
      } finally {
        setLoading(false);
      }
    };

    if (!isNaN(parsedTreeId)) loadTree();
  }, [parsedTreeId]);

  const handleEdit = async () => {
    if (!species.trim()) {
      Alert.alert('Erro', 'Espécie é obrigatória');
      return;
    }

    try {
      setSaving(true);

      await updateTreeById(
        parsedProjectId,
        parsedLocalId,
        parsedTreeId,
        species,
        parsedHeight,
        parsedDiameter,
        status,
        photoUrl
      );

      Alert.alert('Sucesso', 'Árvore atualizada!');
      router.back();
    } catch (e) {
      Alert.alert('Erro', 'Falha ao atualizar árvore');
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
      <Text style={styles.title}>Editar Árvore</Text>

      <TextInput
        placeholder="Espécie"
        value={species}
        onChangeText={setSpecies}
        style={styles.input}
      />

      <TextInput
        placeholder="Altura"
        value={height}
        onChangeText={setHeight}
        style={styles.input}
      />

      <TextInput
        placeholder="Diametro"
        value={diameter}
        onChangeText={setDiameter}
        style={styles.input}
      />

      <TextInput
        placeholder="Status"
        value={status}
        onChangeText={setStatus}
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