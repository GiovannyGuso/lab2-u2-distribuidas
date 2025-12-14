import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useEffect, useMemo, useState } from "react";
import { useRoute } from "@react-navigation/native";
import { Container } from "../../components/container/container";
import { ENDPOINTS } from "../../config/api";
import { LibroFormStyles as s } from "./libro_form.styles";

export const LibroFormScreen = ({ navigation }) => {
  const route = useRoute();
  const libro = route.params?.libro;

  const isEdit = useMemo(() => Boolean(libro?.id), [libro]);

  const [titulo, setTitulo] = useState("");
  const [editorial, setEditorial] = useState("");
  const [idAutor, setIdAutor] = useState("");
  const [idGenero, setIdGenero] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (libro) {
      setTitulo(libro.titulo ?? "");
      setEditorial(libro.editorial ?? "");
      setIdAutor(String(libro.id_autor ?? ""));
      setIdGenero(String(libro.id_genero ?? ""));
      navigation.setOptions({ title: "Editar libro" });
    } else {
      navigation.setOptions({ title: "Crear libro" });
    }
  }, [libro]);

  const onSave = async () => {
    if (!titulo.trim()) return Alert.alert("Validación", "El título es obligatorio.");
    if (!idAutor.trim() || isNaN(Number(idAutor))) return Alert.alert("Validación", "id_autor debe ser numérico.");
    if (!idGenero.trim() || isNaN(Number(idGenero))) return Alert.alert("Validación", "id_genero debe ser numérico.");

    try {
      setSaving(true);
      const url = isEdit ? `${ENDPOINTS.LIBRO}/${libro.id}` : ENDPOINTS.LIBRO;
      const method = isEdit ? "PUT" : "POST";

      const payload = {
        titulo: titulo.trim(),
        editorial: editorial.trim(),
        id_autor: Number(idAutor),
        id_genero: Number(idGenero),
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("save failed");
      navigation.goBack();
    } catch (e) {
      Alert.alert("Error", "No se pudo guardar el libro. Verifica IDs y backend.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container>
      <View style={s.card}>
        <Text style={s.label}>Título</Text>
        <TextInput style={s.input} placeholder="Ej: El Quijote" value={titulo} onChangeText={setTitulo} />

        <Text style={s.label}>Editorial</Text>
        <TextInput style={s.input} placeholder="Opcional" value={editorial} onChangeText={setEditorial} />

        <Text style={s.label}>ID Autor</Text>
        <TextInput
          style={s.input}
          placeholder="Ej: 1"
          keyboardType="numeric"
          value={idAutor}
          onChangeText={setIdAutor}
        />

        <Text style={s.label}>ID Género</Text>
        <TextInput
          style={s.input}
          placeholder="Ej: 2"
          keyboardType="numeric"
          value={idGenero}
          onChangeText={setIdGenero}
        />

        <TouchableOpacity style={s.primaryBtn} onPress={onSave} disabled={saving}>
          <Text style={s.primaryBtnText}>{saving ? "Guardando..." : "Guardar"}</Text>
        </TouchableOpacity>
      </View>
    </Container>
  );
};
