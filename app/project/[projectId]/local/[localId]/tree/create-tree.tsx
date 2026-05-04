import { createTree } from '@/services/api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Input } from '../../../../../../src/components/Input';

export default function AddTree() {
  const { projectId, localId } = useLocalSearchParams();
  const router = useRouter();

  const parsedProjectId = Number(projectId);
  const parsedLocalId = Number(localId);

  const [species, setSpecies] = useState('');
  const [height, setHeight] = useState('');
  const [diameter, setDiameter] = useState('');
  const [status, setStatus] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!species) {
      Alert.alert('Erro', 'Espécie é obrigatória');
      return;
    }

    try {
      setLoading(true);

      await createTree(
        parsedProjectId,
        parsedLocalId,
        {
          species,
          height: height ? Number(height) : null,
          diameter: diameter ? Number(diameter) : null,
          status,
          photoUrl, 
        }
      );

      Alert.alert('Sucesso', 'Árvore cadastrada!');
      router.back();
    } catch (e) {
      console.log(e);
      Alert.alert('Erro', 'Falha ao cadastrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🌳 Nova Árvore</Text>

        <Input placeholder="Espécie" value={species} onChangeText={setSpecies} />
        <Input placeholder="Altura (m)" value={height} onChangeText={setHeight} />
        <Input placeholder="Diâmetro" value={diameter} onChangeText={setDiameter} />
        <Input placeholder="Status" value={status} onChangeText={setStatus} />
        <Input placeholder="URL da Foto" value={photoUrl} onChangeText={setPhotoUrl} />

        <TouchableOpacity
          style={[styles.button, loading && styles.disabled]}
          onPress={handleCreate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Salvar</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  card: {
    margin: 20,
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    gap: 12,
    elevation: 4,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: "#2E7D32",
    textAlign: 'center',
  },

  button: {
    backgroundColor: "#4CAF50",
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  disabled: {
    backgroundColor: "#A5D6A7",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: '600',
  },
});