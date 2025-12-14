import { Text, FlatList, Alert, View } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

import { ENDPOINTS } from "../../config/api";
import { Screen } from "../../components/ui/Screen";
import { HeaderRow } from "../../components/ui/HeaderRow";
import { UIButton } from "../../components/ui/Button";
import { UICard } from "../../components/ui/Card";
import { Colors } from "../../theme/colors";


export const GeneroScreen = ({ navigation }) => {
    console.log("RUTAS DISPONIBLES:", navigation.getState()?.routeNames);

    const [generos, setGeneros] = useState([]);
    const [loading, setLoading] = useState(false);

    const getGeneros = async () => {
        try {
            setLoading(true);
            const res = await fetch(ENDPOINTS.GENERO);
            const json = await res.json();
            setGeneros(Array.isArray(json) ? json : []);
        } catch (e) {
            console.log("ERROR getGeneros:", e);
            Alert.alert("Error", "No se pudo cargar géneros.");
        } finally {
            setLoading(false);
        }
    };

    // Se ejecuta cada vez que entras/regresas a esta pantalla (ideal para refrescar)
    useFocusEffect(
        useCallback(() => {
            getGeneros();
        }, [])
    );

    const onDelete = (id) => {
        Alert.alert("Confirmar", "¿Eliminar este género?", [
            { text: "Cancelar", style: "cancel" },
            {
                text: "Eliminar",
                style: "destructive",
                onPress: async () => {
                    try {
                        const res = await fetch(`${ENDPOINTS.GENERO}/${id}`, { method: "DELETE" });
                        if (!res.ok) throw new Error();
                        setGeneros((prev) => prev.filter((g) => g.id !== id));
                    } catch (e) {
                        Alert.alert("Error", "No se pudo eliminar.");
                    }
                },
            },
        ]);
    };

    return (
        <Screen>
            <HeaderRow
                title="Géneros"
                right={
                    <UIButton
                        title="+ Nuevo"
                        onPress={() => {
                            console.log("RUTAS DISPONIBLES:", navigation.getState()?.routeNames);
                            navigation.navigate("GeneroFormScreen");
                        }}
                    />

                }
            />

            {generos.length === 0 && !loading ? (
                <UICard>
                    <Text style={{ color: Colors.textMuted, fontWeight: "700" }}>
                        No hay géneros registrados.
                    </Text>
                </UICard>
            ) : (
                <FlatList
                    data={generos}
                    keyExtractor={(item) => String(item.id)}
                    refreshing={loading}
                    onRefresh={getGeneros}
                    contentContainerStyle={{ paddingBottom: 18 }}
                    renderItem={({ item }) => (
                        <UICard style={{ marginBottom: 10 }}>
                            <Text style={{ fontSize: 16, fontWeight: "900", color: Colors.text }}>
                                {item.nombre}
                            </Text>
                            <Text style={{ color: Colors.textMuted, marginTop: 2 }}>
                                {item.descripcion ?? "—"}
                            </Text>

                            {/* BOTONES EDITAR / ELIMINAR */}
                            <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
                                <View style={{ flex: 1 }}>
                                    <UIButton
                                        title="Editar"
                                        variant="outline"
                                        onPress={() =>
                                            navigation.navigate("GeneroFormScreen", { genero: item })
                                        }
                                    />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <UIButton
                                        title="Eliminar"
                                        variant="danger"
                                        onPress={() => onDelete(item.id)}
                                    />
                                </View>
                            </View>
                        </UICard>
                    )}
                />
            )}
        </Screen>
    );
};
