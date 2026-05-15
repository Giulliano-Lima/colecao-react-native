import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  SectionList,
  StatusBar,
} from 'react-native';

// 1. Criando os dados simulados (Note que a estrutura é diferente da FlatList)
// Cada objeto PRECISA ter um array chamado "data" e, geralmente, um "title"
const DATA = [
  {
    title: '🍎 Hortifruti',
    data: ['Maçã', 'Banana', 'Tomate', 'Cebola', 'Cenoura'],
  },
  {
    title: '🥩 Carnes e Frios',
    data: ['Peito de Frango', 'Carne Moída', 'Queijo Mussarela', 'Presunto'],
  },
  {
    title: '🥤 Bebidas',
    data: ['Água Mineral', 'Suco de Laranja', 'Café em pó'],
  },
  {
    title: '🧹 Limpeza',
    data: ['Detergente', 'Sabão em pó', 'Amaciante'],
  },
];

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.pageTitle}>Lista de Compras</Text>
      
      {/* 2. Implementando a SectionList */}
      <SectionList
        sections = {DATA}
        renderItem = {({item}) =>(
          <View style={styles.item}>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        )}
        renderSectionHeader = {({section: {title}})=>(
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{title}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

// 5. Estilização dos componentes
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 20,
    backgroundColor: '#f8fafc', // Fundo levemente azulado/cinza
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
    color: '#0f172a',
  },
  headerContainer: {
    backgroundColor: '#e2e8f0', // Fundo do cabeçalho da seção
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#334155',
  },
  item: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  itemText: {
    fontSize: 16,
    color: '#475569',
  },
});

export default App;