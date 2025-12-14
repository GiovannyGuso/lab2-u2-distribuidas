import { View, Text, FlatList, TouchableOpacity, Alert, RefreshControl } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { ENDPOINTS } from "../../config/api";
import { Container } from "../../components/container/container";
import { CardLibro } from "../../components/cardLibro/cardLibro";
import { LibroStyles as s } from "./libro.styles";

export const LibroScreen = ({ navigation }) => {
  const [libros, setLibros] = useState([]);
  const [loading, setLoading] = useState(false);

  const getLibros = async () => {
    try {
      setLoading(true);
      const res = await fetch(ENDPOINTS.LIBRO);
      const json = await res.json();
      setLibros(Array.isArray(json) ? json : []);
    } catch (e) {
      Alert.alert("Error", "No se pudo cargar libros. Revisa BASE_URL y el backend.");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getLibros();
    }, [])
  );

  const onDelete = (id) => {
    Alert.alert("Confirmar", "¿Eliminar este libro?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            const res = await fetch(`${ENDPOINTS.LIBRO}/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("DELETE failed");
            getLibros();
          } catch (e) {
            Alert.alert("Error", "No se pudo eliminar el libro.");
          }
        },
      },
    ]);
  };

  const onEdit = (libro) => navigation.navigate("LibroForm", { libro });

  return (
    <Container>
      <View style={s.header}>
        <Text style={s.title}>Libros</Text>

        <TouchableOpacity style={s.primaryBtn} onPress={() => navigation.navigate("LibroForm")}>
          <Text style={s.primaryBtnText}>+ Nuevo</Text>
        </TouchableOpacity>
      </View>

      {libros.length === 0 && !loading ? (
        <View style={s.emptyBox}>
          <Text style={s.emptyText}>No hay libros registrados.</Text>
        </View>
      ) : (
        <FlatList
          data={libros}
          keyExtractor={(item) => String(item.id)}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={getLibros} />}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <CardLibro
              libro={item}
              onDelete={() => onDelete(item.id)}
              onEdit={() => onEdit(item)}
            />
          )}
        />
      )}
    </Container>
  );
};
