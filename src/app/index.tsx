import Card from "@/compontens/card"
import Cards from "@/compontens/cards"
import { AcaoMove, destaqueMove, Move } from "@/services/move"
import { Link } from "expo-router"
import { FlatList, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
 const Index = ()=>{
    return(
           
        <View style={style.container}>
            <View style={style.divImg}>
                <Image 
                style={style.image}
                source={require("@/assets/images/logo.png")}/>
            </View>
         

            <View style={style.categoria}>
            <TouchableOpacity><Text>Home</Text></TouchableOpacity>
            <TouchableOpacity><Text>TV Show</Text></TouchableOpacity>
            <TouchableOpacity><Text>Movie</Text></TouchableOpacity>
            <TouchableOpacity><Text>Serie</Text></TouchableOpacity>
            </View>
        <ScrollView showsVerticalScrollIndicator={false}> 
            <View  style={style.cartaz}>
                <Image style={style.banner} source={require("@/assets/images/filme4.png")}/>
            </View>

                <Text style={{fontWeight:"bold", marginTop:18, fontSize:18}}>Destaques</Text>                        
                <FlatList 
                contentContainerStyle={style.destaque}
                showsHorizontalScrollIndicator={false}
                data={destaqueMove}
                 keyExtractor={item => item.id}
                renderItem={({item })=> <Card img={item.capa}/>}
                horizontal
                 />    
                <Text style={{fontWeight:"bold", marginTop:18, fontSize:18}}>Destaques</Text>                        
                <FlatList 
                contentContainerStyle={style.destaque}
                showsHorizontalScrollIndicator={false}
                data={AcaoMove}
                 keyExtractor={item => item.id}
                renderItem={({item })=> <Card img={item.capa}/>}
                horizontal
                 />    
                <Text style={{fontWeight:"bold", marginTop:18, fontSize:18}}>Aventoras</Text>                        
                <FlatList 
                contentContainerStyle={style.destaque}
                showsHorizontalScrollIndicator={false}
                data={Move}
                 keyExtractor={item => item.id}
                renderItem={({item})=><Link href={`/info?index=${item.id}`}> <Cards image={item.capa}/></Link>}
                horizontal
                 />    
        </ScrollView>
        </View>
    )
}

const style = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"flex-start",
        padding:32
    }
    ,
    image:{
        width:200,
        height:100,
        resizeMode:"contain",
    },

    divImg:{
         width:"100%",
         marginBottom:10,
         justifyContent:"center",
         alignItems:"center",
    },
    destaque:{
        flexDirection:"row",
        gap:8
    },
    categoria:{
        width:"100%",
        flexDirection:"row",
         marginBottom:15,
        justifyContent:"space-evenly",
        alignItems:"center"
    },
    cartaz:{
        width:"100%",
    },
    banner:{
        width:"100%",
        height:200,
        resizeMode:"cover",
           borderRadius:10
    },
    lista:{
        
    }
})


export default Index