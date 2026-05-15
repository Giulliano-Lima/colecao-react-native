import {View,Text, TouchableOpacity, Alert, StyleSheet} from 'react-native'

export default function App(){
  const handlePress=()=>{
    Alert.alert('Sucesso', 'Botão foi pressionado!')
  };
  
  return(
  <View style={styles.container}>
    <Text style = {styles.title}>App Interativo</Text>
    <TouchableOpacity style = {styles.button} onPress={handlePress}>
      <Text style={styles.buttonText}>Clique aqui👆</Text>
    </TouchableOpacity>
  </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:5,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#BDEC6'
  },
  title:{
fontSize:24,
fontWeight:'bold',
marginTop:30,
color:'#333'

  },
button:{
  backgroundColor:'#007aff',
  paddingHorizontal:30,
  paddingVertical:15,
  borderRadius:25,
  elevation:3, //sombra android
  shadowColor:'#000', //sombra ios
  shadowOffset:{width:0, height:2},
  shadowOpacity:0.25,
  shadowRadius:3.84
},
buttonText:{
  color:'#ffffff',
  fontSize:16,
  fontWeight:'bold',
}
  


})