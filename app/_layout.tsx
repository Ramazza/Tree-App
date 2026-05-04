import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="project/index"
        options={{ title: 'Home' }}
      />
      
      <Stack.Screen
        name="project/[projectId]/index"
        options={{ title: 'Projeto' }}
      />

      <Stack.Screen
        name="project/create-project"
        options={{ title: 'Novo Projeto' }}
      />

      <Stack.Screen
        name="project/[projectId]/edit-project"
        options={{ title: 'Editar Projeto' }}
      />

      <Stack.Screen
        name="project/[projectId]/local/[localId]/index"
        options={{ title: 'Local' }}
      />

      <Stack.Screen
        name="project/[projectId]/local/create-local"
        options={{ title: 'Novo Local' }}
      />

      <Stack.Screen
        name="project/[projectId]/local/[localId]/edit-local"
        options={{ title: 'Editar Local' }}
      />

      <Stack.Screen
        name="project/[projectId]/local/[localId]/tree/create-tree"
        options={{ title: 'Nova Árvore' }}
      />

      <Stack.Screen
        name="project/[projectId]/local/[localId]/tree/[treeId]/index"
        options={{ title: 'Árvore' }}
      />

      <Stack.Screen
        name="project/[projectId]/local/[localId]/tree/[treeId]/edit-tree"
        options={{ title: 'Editar Árvore' }}
      />
    </Stack>
  );
}