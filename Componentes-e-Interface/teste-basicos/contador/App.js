//Componentes basicas react-native
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native'

import {useState} from 'react'

export default function App(){
  const[contador, setContador] = useState(0);
  //let contador = 0
   const incrementar = ()=>{
     setContador(contador +1)
    console.log(contador);
   };
   
   const decrementar= ()=>{
     setContador(contador - 1)
   }

   return(
    <View style = {styles.container}>

      <Text style= {styles.title}>
        contador
      </Text>

      <Text style = {styles.numero}>
        {contador}
      </Text>

      <TouchableOpacity style ={styles.botao} onPress={incrementar}>
        <Text style={styles.textobotao}>
          +
        </Text>
      </TouchableOpacity>  
       
      <TouchableOpacity style ={styles.botao} onPress={decrementar}>
       <Text style={styles.textobotao}>
        -
       </Text>
      </TouchableOpacity>
     
    </View>
    
   )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems:'center',
    backgroundColor:'#8B4513'
  },
  title: {
    fontSize:30,
    fontWeight:'bold',
    marginTop:10,
  },
  numero:{
    fontSize:29,
    fontWeight:'bold',
    marginTop: 10
    },
  botao: {
    backgroundColor:'#F4A460',
    paddingHorizontal:20,
    paddingVertical:5,
    borderRadius:15,
    elevation:3, //sombra android
    shadowColor:'#00O', //sombra ios
    shadowOffset:{width:0, height:2},
    shadowOpacity:0.25,
    shadowRadius:3.84
  },
  textobotao: {
    color:'#ffffff',
    fontSize:20,
    fontWeight:'bold',
  }
});