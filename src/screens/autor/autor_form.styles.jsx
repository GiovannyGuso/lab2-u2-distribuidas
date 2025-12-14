import { useState } from "react";
import { useRoute } from "@react-navigation/native";
import { View, Button, TextInput, Alert } from "react-native";
import { Container } from "../../components/container/container";
import { ENDPOINTS } from "../../config/api";
import { useEffect } from "react";

export const FormAutorScreen = ({ navigation }) => {
  const route = useRoute();
  const autor = route.params?.autor;
  const [name, setName] = useState("");
  const [nacionalidad, setNacionalidad] = useState("");
  console.log("Autor desde formulario", autor);

  useEffect(() => {
    if (autor) {
      setName(autor.nombre);
      setNacionalidad(autor.nacionalidad);
    }
  }, [autor]);

  const saveAutor = async (method) => {
    console.log("Antes de fetch");
    if (autor){
      console.log("Metodo:" + method, " ID:" + autor.id)
    }
    try {
      const response = await fetch(
        method == "POST"
          ? ENDPOINTS.AUTOR
          : method == "PUT"
          ? ENDPOINTS.AUTOR + `/${autor.id}`
          : "",
        {
          method: method,
          body: JSON.stringify({
            nombre: name,
            nacionalidad: nacionalidad,
          }),
          headers: { "Content-Type": "Application/json" },
        }
      );
      const json = await response.json();
      if (method=="POST") {
        Alert.alert("ALERTA AUTOR", "Autor creado exitosamente", [
          {
            text: "Listo",
            onPress: () => navigation.goBack(),
          },
        ]);
      } else {
        Alert.alert("ALERTA AUTOR", "Autor actualizado exitosamente", [
          {
            text: "Listo :)",
            onPress: () => navigation.goBack(),
          },
        ]);
      }

      console.log("Autor creado: ", json);
    } catch (error) {
      console.log("Error en autor formulario", error);
    }
  };

  return (
    
    <Container>
      <View>
        <TextInput
          placeholder="Ingresa el nombre"
          value={name}
          onChangeText={(text) => setName(text)}
        />
        <TextInput
          placeholder="Ingresa la nacionalidad"
          value={nacionalidad}
          onChangeText={(text) => setNacionalidad(text)}
        />
        <Button
          title={autor ? "Actualizar" : "Guardar"}
          onPress={autor ? () => saveAutor("PUT") : () => saveAutor("POST")}
        ></Button>
      </View>
    </Container>
  );
};
