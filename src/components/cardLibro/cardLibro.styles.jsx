import { StyleSheet } from "react-native";

export const CardLibroStyles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EAECF0",
  },
  title: { fontSize: 16, fontWeight: "800", marginBottom: 6, color: "#101828" },
  meta: { color: "#475467", marginBottom: 3 },

  actions: { flexDirection: "row", gap: 10, marginTop: 10 },

  btnOutline: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#003C71",
    alignItems: "center",
  },
  btnOutlineText: { color: "#003C71", fontWeight: "800" },

  btnDanger: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#D92D20",
    alignItems: "center",
  },
  btnDangerText: { color: "white", fontWeight: "800" },
});
