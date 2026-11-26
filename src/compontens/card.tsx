import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from "react-native"

type Img={
    img: ImageSourcePropType 
}

const Card = ({img}:Img)=>{
    return(
        <View style={style.container}>
                <Image style={style.image} source={img}/>
        </View>
    )
}

const style = StyleSheet.create({
    container:{
        width:140,
        height:100,
        paddingTop:15
        
    },
    image:{
        width:"100%",
        height:"100%",
        resizeMode:"cover",
        borderRadius:8
    }
})

export default Card