import { FlatList, Alert, Text, View } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

import { Container } from "../../components/container/container";
import { ENDPOINTS } from "../../config/api";

// UI KIT
import { HeaderRow } from "../../components/ui/HeaderRow";
import { UIButton } from "../../components/ui/Button";
import { UICard } from "../../components/ui/Card";
import { Colors } from "../../theme/colors";

import { Card } from "../../components/card/card"; // tu card actual si quieres mantenerla

export const AutorScreen = ({ navigation }) => {
  const [autores, setAutores] = useState([]);
  const [loading, setLoading] = useState(false);

  const getAutores = async () => {
    try {
      setLoading(true);
      const response = await fetch(ENDPOINTS.AUTOR);
      const json = await response.json();
      setAutores(Array.isArray(json) ? json : []);
    } catch (error) {
      Alert.alert("Error", "No se pudo cargar autores.");
    } finally {
      setLoading(false);
    }
  };

  const onDelete = (id) => {
    Alert.alert("Confirmar", "¿Eliminar este autor?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            const response = await fetch(`${ENDPOINTS.AUTOR}/${id}`, { method: "DELETE" });

            // BUG FIX: no hagas console.log(response.json()) sin await
            if (!response.ok) throw new Error("DELETE failed");

            setAutores((prev) => prev.filter((autor) => autor.id !== id));
            Alert.alert("Éxito", "Eliminado correctamente");
          } catch (error) {
            Alert.alert("Error", "No se pudo eliminar");
          }
        },
      },
    ]);
  };

  const onEdit = async (id) => {
    try {
      const response = await fetch(`${ENDPOINTS.AUTOR}/${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      const autor = await response.json();
      if (autor) navigation.navigate("AutorForm", { autor });
    } catch (error) {
      Alert.alert("Error", "Ha ocurrido un error al editar.");
    }
  };

  useFocusEffect(
    useCallback(() => {
      getAutores();
    }, [])
  );

  return (
    <Container>
      <HeaderRow
        title="Autores"
        right={<UIButton title="+ Nuevo" onPress={() => navigation.navigate("AutorForm")} />}
      />

      {autores.length === 0 && !loading ? (
        <UICard>
          <Text style={{ color: Colors.textMuted, fontWeight: "700" }}>
            No hay autores registrados.
          </Text>
        </UICard>
      ) : (
        <FlatList
          data={autores}
          keyExtractor={(item) => String(item.id)}
          refreshing={loading}
          onRefresh={getAutores}
          contentContainerStyle={{ paddingBottom: 18 }}
          renderItem={({ item }) => (
            <View style={{ marginBottom: 10 }}>
              {/* Opción 1: usar tu Card actual */}
              <Card
                id={item.id}
                nombre={item.nombre}
                nacionalidad={item.nacionalidad}
                onDelete={() => onDelete(item.id)}
                onEdit={() => onEdit(item.id)}
              />
            </View>
          )}
        />
      )}
    </Container>
  );
};
