import React from 'react';
import { SafeAreaView, View, FlatList, StyleSheet, Text, StatusBar } from 'react-native';

// 1. Criando os dados simulados que vão popular a lista
const DATA = [
  { id: '1', title: 'Comprar pão' },
  { id: '2', title: 'Comprar livros' },
  { id: '3', title: 'Comprar lubrificante' },

  { id: '4', title: 'Estudar React Native' },
  { id: '5', title: 'Estudar Banco de Dados' },
  { id: '6', title: 'Estudar Redes de Computadores' },

  { id: '7', title: 'Fazer exercícios' },
  { id: '8', title: 'Fazer o janta' },
  { id: '9', title: 'Fazer a limpeza de casa' },

  { id: '10', title: 'Ler um livro' },
  { id: '11', title: 'Ler as noticias' },
  { id: '12', title: 'Ler as mensagens do grupo' },

  { id: '13', title: 'Beber muita água' },
  { id: '14', title: 'Beber um suco' },
  { id: '15', title: 'Beber refrigerante' },
  
  { id: '16', title: 'Organizar a mesa de trabalho' },
  { id: '17', title: 'Organizar o armario' },
  { id: '18', title: 'Organizar o computador' },
];

// 2. Criando o componente visual de cada item da lista
const Item = ({ title }) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

export default function App () {
  // 3. Função que diz à FlatList como renderizar cada item
  const renderItem = ({ item }) => (
    <Item title={item.title} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Minhas Tarefas</Text>
     
      {/* 4. Implementando a FlatList */}
       <FlatList
       data = {DATA}  // fonte de dados (Array)
       renderItem = {renderItem}  // componente que vai desenhar cada linha
       keyExtractor = {item => item.id}
       ></FlatList>
      
    </SafeAreaView>
  );
};

// 5. Estilização dos componentes
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 20,
    backgroundColor: '#f4f4f5',  // Fundo cinza claro
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
    color: '#18181b',
  },
  item: {
    backgroundColor: '#ffffff', // Fundo branco para o card
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12, // Bordas arredondadas
    // Sombras para iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    // Sombra para Android
    elevation: 3, 
  },
  title: {
    fontSize: 18,
    color: '#3f3f46',
  },
});

