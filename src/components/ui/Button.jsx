import { TouchableOpacity, Text } from "react-native";
import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";

export const UIButton = ({ title, onPress, variant = "primary", disabled }) => {
  const bg = variant === "primary" ? Colors.primary : variant === "danger" ? Colors.danger : "transparent";
  const border = variant === "outline" ? Colors.primary : variant === "danger" ? Colors.danger : "transparent";
  const txt = variant === "primary" || variant === "danger" ? "white" : Colors.primary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: Radius.md,
        backgroundColor: bg,
        borderWidth: variant === "outline" ? 1 : 0,
        borderColor: border,
        opacity: disabled ? 0.6 : 1,
        alignItems: "center",
      }}
    >
      <Text style={{ color: txt, fontWeight: "800" }}>{title}</Text>
    </TouchableOpacity>
  );
};
