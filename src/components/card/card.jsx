import { Text, View } from "react-native";
import { UICard } from "../ui/Card";
import { UIButton } from "../ui/Button";
import { Colors } from "../../theme/colors";

export const Card = ({ id, nombre, nacionalidad, onDelete, onEdit }) => {
  return (
    <UICard style={{ gap: 8 }}>
      {/* CONTENIDO */}
      <View>
        <Text style={{ fontSize: 12, fontWeight: "700", color: Colors.textMuted }}>
          ID #{id}
        </Text>

        <Text style={{ fontSize: 16, fontWeight: "900", color: Colors.text, marginTop: 4 }}>
          {nombre}
        </Text>

        <Text style={{ color: Colors.textMuted, marginTop: 2 }}>
          Nacionalidad: {nacionalidad}
        </Text>
      </View>

      {/* ACCIONES */}
      <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
        <View style={{ flex: 1 }}>
          <UIButton title="Editar" variant="outline" onPress={onEdit} />
        </View>

        <View style={{ flex: 1 }}>
          <UIButton title="Eliminar" variant="danger" onPress={onDelete} />
        </View>
      </View>
    </UICard>
  );
};
