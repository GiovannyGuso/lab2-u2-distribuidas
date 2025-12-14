import { StyleSheet } from "react-native";

export const GeneroStyles = StyleSheet.create({
  header: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "700" },

  primaryBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "#003C71",
  },
  primaryBtnText: { color: "white", fontWeight: "700" },

  emptyBox: {
    padding: 18,
    borderRadius: 12,
    backgroundColor: "#F2F4F7",
  },
  emptyText: { color: "#475467" },
});
