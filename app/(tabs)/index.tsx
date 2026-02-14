import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

// Reemplaza con tu IP local (ej. 192.168.1.65)
const API_URL = 'http://192.168.100.104:8000/api-mike/empleados/';


interface Empleado {
  nombre_completo: string;
  puesto: string;
  fecha_registro: string;
}


export default function HomeScreen() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmpleados();
  }, []);

  const fetchEmpleados = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setEmpleados(data);
    } catch (error) {
      console.error("Error cargando empleados:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel de Empleados</Text>
      
      <FlatList
        data={empleados}
        keyExtractor={(item) => item.nombre_completo}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.nombre_completo}</Text>
            <Text style={styles.role}>{item.puesto}</Text>
            <Text style={styles.date}>
              Registrado: {new Date(item.fecha_registro).toLocaleDateString()}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  card: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#007AFF'
  },
  name: { fontSize: 18, fontWeight: '600' },
  role: { fontSize: 14, color: '#666', marginVertical: 4 },
  date: { fontSize: 12, color: '#999' }
});