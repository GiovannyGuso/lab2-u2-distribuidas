import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    card:{
        width:'100%',
        backgroundColor:"#1bdc22ff",
        padding: 10,
        shadowColor: '#000',
        shadowOpacity: 0.20,
        shadowRadius:5,
        elevation:5,
        gap:4,
        flexDirection:'row',
        justifyContent:'space-between'
        
    },
    title:{
        fontSize: 25,
        color: '#444'
    },
    texto:{
        fontSize:16,
        color:'#d32b2bff'
    },
    container_body:{
       gap:4
    },
    container_buttons:{
        alignItems:'center',
        justifyContent:'center',
        gap:4
    }

});