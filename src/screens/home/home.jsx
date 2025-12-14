import { Text, View, Image } from "react-native";
import { Screen } from "../../components/ui/Screen";
import { UICard } from "../../components/ui/Card";
import { UIButton } from "../../components/ui/Button";
import { styles } from "./home.styles";

export const HomeScreen = ({ navigation }) => {
  return (
    <Screen>
      {/* HEADER INSTITUCIONAL */}
      <View style={styles.header}>
        <Image
          source={require("../../../assets/espe.png")}
          style={styles.logo}
          resizeMode="contain"
        />


        <Text style={styles.title}>Biblioteca ESPE</Text>
        <Text style={styles.subtitle}>
          Sistema de gestión bibliográfica institucional
        </Text>
      </View>

      {/* BIENVENIDA */}
      <UICard style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>Bienvenido</Text>
        <Text style={styles.welcomeText}>
          La aplicación Biblioteca ESPE permite administrar autores, géneros y
          libros mediante una API RESTful conectada a PostgreSQL.
        </Text>
      </UICard>

      {/* ACCESOS */}
      <UICard style={styles.quickCard}>
        <UIButton title="Gestión de Autores" onPress={() => navigation.navigate("Autor")} />
        <UIButton title="Gestión de Géneros" onPress={() => navigation.navigate("Genero")} />
        <UIButton title="Gestión de Libros" onPress={() => navigation.navigate("Libro")} />
      </UICard>
    </Screen>
  );
};
