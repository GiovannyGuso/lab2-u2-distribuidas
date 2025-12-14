import { View, Text } from "react-native";
import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";
import { Spacing } from "../../theme/spacing";

export const EmptyState = ({ text }) => (
  <View style={{ backgroundColor: "#EEF2F6", padding: Spacing.md, borderRadius: Radius.md }}>
    <Text style={{ color: Colors.textMuted, fontWeight: "700" }}>{text}</Text>
  </View>
);
