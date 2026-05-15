import {View, Text, TouchableOpacity, StyleSheet} from 'react-native'
import {useState} from 'react'

export default function CartaoVisita(){

 const [cor, setCor] = useState('#007AFF')
 const [visualizacoes, setVisualizacoes] = useState(0)

  const mudarCor = ()=>{
    const cores =['#007AFF', '#FF3B30', '#34C759']
    const novaCor = cores[Math.floor(Math.random()*cores.length)];
    setCor(novaCor)
    setVisualizacoes(visualizacoes+1)
  }
  return(
    <View style = {styles.container}>
      <View style = {[styles.cartao, {borderLeftColor:cor}]}>
        <Text>🧍 Leo Machado</Text>
        <Text>💻 Desenvolvedor Mobile</Text>
        <Text>📧 leooleao@gmail.com</Text>
        <Text>📞 (81) 91234-1234</Text>

        <TouchableOpacity onPress={mudarCor} style={{backgroundColor:cor}}>
           <Text>Mudar cor</Text>
        </TouchableOpacity>
        <Text>Visualizações: {visualizacoes}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: 'center', //vertical
    alignItems: 'center', //horizantal
    backgroundColor:'#0000'
  }, cartao:{
    backgroundColor:'#FFFFF',
    padding:24,
    borderRadius:12,
    borderLeftWidth:8,
    width:'85%',

    //configuração de sombra IOS:
    shadowColor:'#000',
    shadowOffset:{width:0, height:4},
    shadowOpacity:2.4,
    shadowRadius:8,

    //sombra android:
    elevation:5
  }

})