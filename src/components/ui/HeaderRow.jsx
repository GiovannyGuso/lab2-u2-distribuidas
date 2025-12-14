import { View, Text } from "react-native";
import { Colors } from "../../theme/colors";

export const HeaderRow = ({ title, right }) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
    <Text style={{ fontSize: 22, fontWeight: "900", color: Colors.text }}>{title}</Text>
    {right}
  </View>
);
