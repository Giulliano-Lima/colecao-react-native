import {View, StyleSheet} from 'react-native'
import CartaoVisita from './components/CartaoVisita'
export default function App (){
  return(
    <View style = {styles.container}>
    <CartaoVisita/>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: 'center', //vertical
    alignItems: 'center', //horizantal
    backgroundColor:'#0000'
  }})