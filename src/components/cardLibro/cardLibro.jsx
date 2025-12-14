import { View, Text, TouchableOpacity } from "react-native";
import { CardLibroStyles as s } from "./cardLibro.styles";

export const CardLibro = ({ libro, onEdit, onDelete }) => {
  return (
    <View style={s.card}>
      <Text style={s.title}>{libro.titulo}</Text>

      <Text style={s.meta}>Editorial: {libro.editorial ?? "—"}</Text>
      <Text style={s.meta}>id_autor: {libro.id_autor} | id_genero: {libro.id_genero}</Text>

      <View style={s.actions}>
        <TouchableOpacity style={s.btnOutline} onPress={onEdit}>
          <Text style={s.btnOutlineText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.btnDanger} onPress={onDelete}>
          <Text style={s.btnDangerText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
