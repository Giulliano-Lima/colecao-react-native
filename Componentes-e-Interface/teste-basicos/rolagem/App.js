import {View, Text, StyleSheet, ScrollView} from 'react-native'

export default function App (){
  return(
    <View>
      <ScrollView>
        <Text style ={styles.numero}>1</Text>
        <Text style ={styles.numero}>2</Text>
        <Text style ={styles.numero}>3</Text>
        <Text style ={styles.numero}>4</Text>
        <Text style ={styles.numero}>5</Text>
        <Text style ={styles.numero}>6</Text>
        <Text style ={styles.numero}>7</Text>
        <Text style ={styles.numero}>8</Text>
        <Text style ={styles.numero}>9</Text>
        <Text style ={styles.numero}>10</Text>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  numero:{
    fontSize: 80
  }
})