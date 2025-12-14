import { Alert } from "react-native";
import { useEffect, useState } from "react";
import { useRoute } from "@react-navigation/native";

import { ENDPOINTS } from "../../config/api";
import { Screen } from "../../components/ui/Screen";
import { UICard } from "../../components/ui/Card";
import { UIInput } from "../../components/ui/Input";
import { UIButton } from "../../components/ui/Button";

export const GeneroFormScreen = ({ navigation }) => {
  const route = useRoute();
  const genero = route.params?.genero;

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (genero) {
      setNombre(genero.nombre ?? "");
      setDescripcion(genero.descripcion ?? "");
    }
  }, [genero]);

  const onSave = async () => {
    if (!nombre.trim()) {
      Alert.alert("Validación", "El nombre es obligatorio");
      return;
    }

    try {
      setSaving(true);

      const url = genero
        ? `${ENDPOINTS.GENERO}/${genero.id}`
        : ENDPOINTS.GENERO;

      const method = genero ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, descripcion }),
      });

      if (!res.ok) throw new Error();

      Alert.alert(
        "Éxito",
        genero ? "Género actualizado" : "Género creado",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } catch (e) {
      Alert.alert("Error", "No se pudo guardar el género");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen>
      <UICard style={{ gap: 12 }}>
        <UIInput
          label="Nombre"
          placeholder="Ej: Terror"
          value={nombre}
          onChangeText={setNombre}
        />

        <UIInput
          label="Descripción"
          placeholder="Opcional"
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
        />

        <UIButton
          title={saving ? "Guardando..." : genero ? "Actualizar" : "Guardar"}
          onPress={onSave}
          disabled={saving}
        />
      </UICard>
    </Screen>
  );
};
