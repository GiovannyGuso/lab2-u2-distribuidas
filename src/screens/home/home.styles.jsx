import { StyleSheet } from "react-native";
import { Colors } from "../../theme/colors";

export const styles = StyleSheet.create({
  header: {
    marginBottom: 20,
    alignItems: "center",
    paddingVertical: 10,
  },
  

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: Colors.primary,   // Azul institucional
    textAlign: "center",
    letterSpacing: 0.5,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: "center",
    maxWidth: "90%",
    lineHeight: 20,
  },

  welcomeCard: {
    marginBottom: 16,
  },

  welcomeTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.text,
  },

  welcomeText: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 20,
  },

  quickCard: {
    gap: 12,
  },

  quickTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: Colors.textMuted,
  },

  footer: {
    marginTop: 20,
    alignItems: "center",
  },

  footerText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  logo: {
  width: 110,
  height: 110,
  marginBottom: 10,
},

});
