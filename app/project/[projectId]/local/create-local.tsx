import { createLocal } from '@/services/api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Input } from '../../../../src/components/Input';

export default function CreateLocal() {
  const { projectId } = useLocalSearchParams();
  const router = useRouter();

  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {

      try {
        setLoading(true);
        await createLocal(Number(projectId), name);

        Alert.alert('Sucesso', 'Local Criado!');
        router.back();
      } catch {
        Alert.alert('Erro', 'Falha ao criar o local');
      } finally {
        setLoading(false);
      }
    };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🌳 Novo Local</Text>

        <Input
          value={name}
          onChangeText={setName}
          placeholder="Nome do local"
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.disabled]}
          onPress={handleCreate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Criar Local</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    gap: 16,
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
  },

  disabled: {
    backgroundColor: "#A5D6A7",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: '600',
  },
});