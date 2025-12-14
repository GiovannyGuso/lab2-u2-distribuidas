import { StyleSheet } from "react-native";

export const GeneroFormStyles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: "#EAECF0",
  },
  label: { fontWeight: "700", color: "#344054" },
  input: {
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  inputArea: { minHeight: 90, textAlignVertical: "top" },

  primaryBtn: {
    marginTop: 6,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#003C71",
    alignItems: "center",
  },
  primaryBtnText: { color: "white", fontWeight: "800" },
});
