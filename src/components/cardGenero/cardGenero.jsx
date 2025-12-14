import { Text, View, Button } from "react-native";
import { CardGeneroStyles } from "./cardGenero.styles";

export const CardGenero = (props) => {
  return (
      
        <View style={CardGeneroStyles.card}>
          <Text style={CardGeneroStyles.texto}>Nombre: {props.nombre}</Text>
          <Text style={CardGeneroStyles.texto}>Descripcion: {props.descripcion}</Text>
          <Button color='red' title="Eliminar" onPress={props.onDelete}  />
          <Button title="Editar" onPress={props.onEdit} />
        </View>
  );
};


