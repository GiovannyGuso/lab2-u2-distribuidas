import { StyleSheet } from "react-native";

export const CardGeneroStyles = StyleSheet.create({
    card:{
        width:'100%',
        backgroundColor:"#40949bff",
        padding: 10,
        elevation:5,
        
    },
    title:{
        fontSize: 25,
        color: '#444'
    },
    texto:{
        fontSize:16,
        color:'#000000ff'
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