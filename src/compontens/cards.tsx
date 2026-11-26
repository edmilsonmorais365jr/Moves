import { Image, ImageSourcePropType, StyleSheet, TouchableOpacity, View } from "react-native"

interface Img{
    image: ImageSourcePropType
}

const Cards = ({image}:Img)=>{
    return(
        <View style={style.container}>
        
            <Image style={style.image} source={image}/>
       
        </View>
            
    )
}

const style = StyleSheet.create({
       container:{
        width:140,

        paddingTop:15
        
    },
    image:{
        width:"100%",
        height:250,
        resizeMode:"cover",
        borderRadius:8
    }

})

export default Cards