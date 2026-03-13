import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function App() {
  const [novaTarefa, setNovaTarefa] = useState("");

  const [listaTarefas, setListaTarefas] = useState([]);

  const adicionarTarefa = () => {
    if (novaTarefa.trim() === "") return;

    const tarefaObjeto = {
      id: String(Date.now()),
      texto: novaTarefa,
    };
    setListaTarefas([...listaTarefas, tarefaObjeto]);

    setNovaTarefa("");
  };

  const removerTarefa = (idParaRemover) => {
    const listaFiltrada = listaTarefas.filter(
      (item) => item.id !== idParaRemover,
    );

    setListaTarefas(listaFiltrada);
  };

  return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Minhas Tarefas</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="O que vamos fazer hoje?"
            value={novaTarefa}
            onChangeText={setNovaTarefa}
          />
          <TouchableOpacity
            style={styles.botaoAdicionar}
            onPress={adicionarTarefa}
          >
            <Text style={styles.textoBotaoAdicionar}>+</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={listaTarefas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemLista}>
              <Text style={styles.textoItem}>{item.texto}</Text>
              <TouchableOpacity
                style={styles.botaoRemover}
                onPress={() => removerTarefa(item.id)}
              >
                <Text style={styles.textoBotaoRemover}>x</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={() => (
            <Text style={styles.textoVazio}>
              Nenhuma tarefa por aqui. Você está livre
            </Text>
          )}
        />
      </View>
  );
};

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: "#2a0a0a",
  padding: 20,
},
titulo: {
  fontSize: 28,
  fontWeight: "bold",
  color: "#ff2d2d",
  marginBottom: 20,
  textAlign: "center",
},
inputContainer: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 20,
},
input: {
  flex: 1,
  backgroundColor: "#3b0f0f",
  color: "#fff",
  borderRadius: 8,
  padding: 10,
  fontSize: 16,
  borderWidth: 1,
  borderColor: "#ff2d2d",
  marginRight: 10,
},
botaoAdicionar: {
  backgroundColor: "#ff2d2d",
  paddingVertical: 10,
  paddingHorizontal: 16,
  borderRadius: 8,
  justifyContent: "center",
  alignItems: "center",
},
textoBotaoAdicionar: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 18,
},
itemLista: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#3b0f0f",
  padding: 12,
  borderRadius: 8,
  marginBottom: 10,
  justifyContent: "space-between",
},
textoItem: {
  color: "#fff",
  fontSize: 16,
  flex: 1,
},
botaoRemover: {
  backgroundColor: "#a30000",
  padding: 8,
  borderRadius: 8,
  marginLeft: 10,
  justifyContent: "center",
  alignItems: "center",
},
textoBotaoRemover: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 16,
},
textoVazio: {
  color: "#ff2d2d",
  fontSize: 16,
  textAlign: "center",
  marginTop: 40,
},

});