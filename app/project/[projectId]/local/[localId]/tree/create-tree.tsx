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

  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const newErrors: any = {};

    if (!species.trim()) {
      newErrors.species = 'Espécie é obrigatória';
    } else if (species.trim().length < 3) {
      newErrors.species = 'Mínimo de 3 caracteres';
    }

    if (!height.trim()) {
      newErrors.height = 'Altura é obrigatória';
    } else {
      const h = Number(height);
      if (isNaN(h)) {
        newErrors.height = 'Altura deve ser um número';
      } else if (h <= 0) {
        newErrors.height = 'Altura deve ser maior que 0';
      }
    }

    if (!diameter.trim()) {
      newErrors.diameter = 'Diâmetro é obrigatório';
    } else {
      const d = Number(diameter);
      if (isNaN(d)) {
        newErrors.diameter = 'Diâmetro deve ser um número';
      } else if (d <= 0) {
        newErrors.diameter = 'Diâmetro deve ser maior que 0';
      }
    }

  if (!status.trim()) {
    newErrors.status = 'Status é obrigatório';
  }

    // if (photoUrl && !photoUrl.startsWith('http')) {
    //   newErrors.photoUrl = 'URL inválida';
    // }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      await createTree(parsedProjectId, parsedLocalId, {
        species: species.trim(),
        height: height ? Number(height) : null,
        diameter: diameter ? Number(diameter) : null,
        status: status.trim(),
        photoUrl: photoUrl.trim(),
      });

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

        <Input
          placeholder="Espécie"
          value={species}
          onChangeText={setSpecies}
        />
        {errors.species && <Text style={styles.error}>{errors.species}</Text>}

        <Input
          placeholder="Altura (m)"
          value={height}
          onChangeText={setHeight}
          keyboardType="numeric"
        />
        {errors.height && <Text style={styles.error}>{errors.height}</Text>}

        <Input
          placeholder="Diâmetro"
          value={diameter}
          onChangeText={setDiameter}
          keyboardType="numeric"
        />
        {errors.diameter && <Text style={styles.error}>{errors.diameter}</Text>}

        <Input
          placeholder="Status"
          value={status}
          onChangeText={setStatus}
        />
        {errors.status && <Text style={styles.error}>{errors.status}</Text>}

        <Input
          placeholder="URL da Foto"
          value={photoUrl}
          onChangeText={setPhotoUrl}
        />
        {errors.photoUrl && <Text style={styles.error}>{errors.photoUrl}</Text>}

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

  error: {
    color: 'red',
    fontSize: 12,
    marginTop: -8,
    marginBottom: 4,
  },
});