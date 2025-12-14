import { Alert } from "react-native";
import { useState, useEffect } from "react";
import { useRoute } from "@react-navigation/native";

import { Container } from "../../components/container/container";
import { ENDPOINTS } from "../../config/api";

// UI KIT
import { UICard } from "../../components/ui/Card";
import { UIInput } from "../../components/ui/Input";
import { UIButton } from "../../components/ui/Button";

export const FormAutorScreen = ({ navigation }) => {
  const route = useRoute();
  const autor = route.params?.autor;

  const [name, setName] = useState("");
  const [nacionalidad, setNacionalidad] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (autor) {
      setName(autor.nombre ?? "");
      setNacionalidad(autor.nacionalidad ?? "");
    }
  }, [autor]);

  const saveAutor = async (method) => {
    if (!name.trim()) return Alert.alert("Validación", "El nombre es obligatorio.");

    try {
      setSaving(true);

      const url =
        method === "POST"
          ? ENDPOINTS.AUTOR
          : method === "PUT"
          ? `${ENDPOINTS.AUTOR}/${autor.id}`
          : ENDPOINTS.AUTOR;

      const response = await fetch(url, {
        method,
        body: JSON.stringify({
          nombre: name.trim(),
          nacionalidad: nacionalidad.trim(),
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("save failed");

      Alert.alert("Autor", autor ? "Actualizado exitosamente" : "Creado exitosamente", [
        { text: "Listo", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar el autor.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container>
      <UICard style={{ gap: 12 }}>
        <UIInput
          label="Nombre"
          placeholder="Ingresa el nombre"
          value={name}
          onChangeText={setName}
        />

        <UIInput
          label="Nacionalidad"
          placeholder="Ingresa la nacionalidad"
          value={nacionalidad}
          onChangeText={setNacionalidad}
        />

        <UIButton
          title={saving ? "Guardando..." : autor ? "Actualizar" : "Guardar"}
          onPress={autor ? () => saveAutor("PUT") : () => saveAutor("POST")}
          disabled={saving}
        />
      </UICard>
    </Container>
  );
};
