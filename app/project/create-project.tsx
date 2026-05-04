import { createProject } from '@/services/api';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Input } from '../../src/components/Input';

export default function CreateProject() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
      if (!name || !description) {
        Alert.alert('Erro', 'Preencha todos os campos');
        return;
      }
  
      try {
        setLoading(true);
  
        await createProject(name, description);
  
        Alert.alert('Sucesso', 'Projeto criado!');
        setName('');
        setDescription('');

        return true;
      } catch {
        Alert.alert('Erro', 'Falha ao criar Projeto');
      } finally {
        setLoading(false);
      }
    };

  return (
    <View style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.title}>🌳 Novo Projeto</Text>
    
            <Input
              value={name}
              onChangeText={setName}
              placeholder="Nome do Projeto"
            />
    
            <Input
              value={description}
              onChangeText={setDescription}
              placeholder="Descrição do Projeto"
            />
    
            <TouchableOpacity
              style={[styles.button, loading && styles.disabled]}
              onPress={async () => {
                const success = await handleCreate();

                if (success) {
                  router.back();
                }
              }}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.buttonText}>Criar Projeto</Text>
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