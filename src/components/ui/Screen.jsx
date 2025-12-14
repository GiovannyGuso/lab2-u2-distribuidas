import { View } from "react-native";
import { Colors } from "../../theme/colors";
import { Spacing } from "../../theme/spacing";

export const Screen = ({ children, style }) => (
  <View style={[{ flex: 1, backgroundColor: Colors.bg, padding: Spacing.md }, style]}>
    {children}
  </View>
);
