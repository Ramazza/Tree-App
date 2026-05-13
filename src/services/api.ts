const API_URL = process.env.EXPO_PUBLIC_API_URL;
const API_KEY = process.env.EXPO_PUBLIC_API_KEY;

// Centralized fetch helper
const apiFetch = async (url: string, options: RequestInit = {}) => {

  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY as string, 
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Request failed: ${res.status} - ${text}`);
  }

  return res;
};

//==========================================
// Projects
//==========================================

// Create Project
export const createProject = async (name: string, description: string, status: string) => {
  const res = await apiFetch('/projects', {
    method: 'POST',
    body: JSON.stringify({ name, description, status }),
  });

  return res.json();
};

// Get Projects
export const getProjects = async () => {
  const res = await apiFetch('/projects');
  return res.json();
};

// Get project by id
export const getProjectById = async (id: number) => {
  const res = await apiFetch(`/projects/${id}`);
  return res.json();
}

// Update project by id
export const updateProjectById = async (id: number, name: string, description: string, status: string) => {
  const res = await apiFetch(`/projects/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({name, description, status})
  });

  return res.json();
}

// Delete project by id
export const deleteProjectById = async (id: number) => {
  await apiFetch(`/projects/${id}`, {
    method: 'DELETE'
  });
}

//==========================================
// Locals
//==========================================

// Create local
export const createLocal = async (projectId: number, name: string, description: string, address: string) => {
  const res = await apiFetch(`/projects/${projectId}/locals`, {
    method: 'POST',
    body: JSON.stringify({ name, description, address }),
  });

  return res.json();
};

// Get Locals
export const getLocals = async (projectId: number) => {
  const res = await apiFetch(`/projects/${projectId}/locals`);
  return res.json();
};

// Get local by id
export const getLocalById = async (projectId: number, id: number) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${id}`);
  return res.json();
}

// Update local by id
export const updateLocalById = async (projectId: number, id: number, name: string, description: string, address: string) => {
  const res =  await apiFetch(`/projects/${projectId}/locals/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({name, description, address})
  });

  return res.json();
}

// Delete local by id
export const deleteLocalById = async (projectId: number, id: number) => {
  await apiFetch(`/projects/${projectId}/locals/${id}`, {
    method: 'DELETE'
  });
}

//==========================================
// Trees
//==========================================

// Create tree
export const createTree = async (
  projectId: number, 
  localId: number, 
  internalTreeId: number,
  species: string, 
  popularName: string,
  plantedAt: string, 
  latitude: number, 
  longitude: number
) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees`, {
    method: 'POST',
    body: JSON.stringify({internalTreeId, species, popularName, plantedAt, latitude, longitude}),
  });

  return res.json();
};

// Get all trees
export const getTrees = async (projectId:number, localId: number) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees`);
  return res.json();
};

// Get tree by id
export const getTreeById = async (projectId: number, localId: number, id: number) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${id}`);
  return res.json();
}

// Update tree by id
export const updateTreeById = async (
  projectId: number, 
  localId: number, 
  id: number, 
  internalTreeId: number,
  species: string, 
  popularName: string,
  plantedAt: string, 
  latitude: number, 
  longitude: number
) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({internalTreeId, species, popularName, plantedAt, latitude, longitude})
  });

  return res.json();
}

// Delete tree by id

export const deleteTreeById = async (projectId: number, localId: number, id: number) => {
  await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${id}`, {
    method: 'DELETE'
  });
}

//==========================================
// Tree Measurement
//==========================================

// Create measurement
export const createTreeMeasurement = async (
  projectId: number, 
  localId: number, 
  treeId: number, 
  height: number,
  dap: number,
  status: string,
  photoUrl: string,
  notes: string,
  management: string
) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${treeId}/measurements`, {
    method: 'POST',
    body: JSON.stringify({height, dap, status, photoUrl, notes, management}),
  });

  return res.json();
};

// Get all measurements
export const getTreeMeasurements = async (projectId:number, localId: number, treeId: number) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${treeId}/measurements`);
  return res.json();
};

// Get tree measurement by id
export const getTreeMeasurementById = async (projectId: number, localId: number, treeId: string, id: number) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${treeId}/measurements/${id}`);
  return res.json();
}

// Update tree measurement by id
export const updateTreeMeasurementById = async (
  projectId: number, 
  localId: number, 
  treeId: number,
  id: number, 
  height: number,
  dap: number,
  status: string,
  photoUrl: string,
  notes: string,
  management: string
) => {
  const res = await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${treeId}/measurements/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({height, dap, status, photoUrl, notes, management})
  });

  return res.json();
}

// Delete tree measurement by id

export const deleteTreeMeasurementById = async (projectId: number, localId: number, treeId: number, id: number) => {
  await apiFetch(`/projects/${projectId}/locals/${localId}/trees/${treeId}/measurements/${id}`, {
    method: 'DELETE'
  });
}
