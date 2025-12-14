import { View, Text, TextInput } from "react-native";
import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";

export const UIInput = ({ label, value, onChangeText, placeholder, multiline, keyboardType }) => (
  <View style={{ gap: 6 }}>
    {label ? <Text style={{ fontWeight: "800", color: Colors.textMuted }}>{label}</Text> : null}
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      multiline={multiline}
      keyboardType={keyboardType}
      style={{
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: Radius.md,
        paddingHorizontal: 12,
        paddingVertical: 10,
        minHeight: multiline ? 90 : undefined,
        textAlignVertical: multiline ? "top" : "auto",
      }}
    />
  </View>
);
