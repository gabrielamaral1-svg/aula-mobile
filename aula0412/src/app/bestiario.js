import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  Pressable,
  FlatList,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";
import * as SQLite from "expo-sqlite";

const API_URL = "https://6b10b23d1d9340df4e95e09d.mockapi.io/bichos";

export default function Bestiario() {
  const [bichos, setBicho] = useState([]);
  const [nomeBicho, setNomeBicho] = useState("");
  const [habitatBicho, setHabitatBicho] = useState("");
  const [perigoBicho, setPerigoBicho] = useState("");
  const [poderBicho, setPoderBicho] = useState(0);
  const [origemBicho, setOrigemBicho] = useState("");
  const [idEditando, setIdEditando] = useState(0);

  function textoPerigo (compara) {
  if (compara > 5) {
    setPerigoBicho("");
    } else if (compara < 1) {
      setPerigoBicho("");
      } else {
    setPerigoBicho(compara);
    }
  }

  async function buscarBichos() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setBicho(dados);
  }

  async function salvarBichos() {
    if (nomeBicho == "") {
  return;
}
if (habitatBicho == "") {  
  return;
}
if (perigoBicho == "") {  
  return;
}
if (poderBicho == "") {
  return;
}
if (origemBicho == "") {
  return;
}
    if (idEditando === 0) {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeBicho,
          habitat: habitatBicho,
          perigo: perigoBicho,
          poder: poderBicho,
          origem: origemBicho,
        }),
      });
    } else {
      await fetch(API_URL + "/" + idEditando, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeBicho,
          habitat: habitatBicho,
          perigo: perigoBicho,
          poder: poderBicho,
          origem: origemBicho,
        }),
      });

      setIdEditando(0);
    }
    setNomeBicho("");
    setHabitatBicho("");
    setPerigoBicho(0);
    setPoderBicho("");
    setOrigemBicho("");
    buscarBichos();
  }

  async function excluir(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    buscarBichos();
  }

  async function editar(item) {
    setIdEditando(item.id);
    setNomeBicho(item.nome);
    setHabitatBicho(item.habitat);
    setPerigoBicho(item.perigo);
    setPoderBicho(item.poder);
    setOrigemBicho(item.origem);
  }

  useEffect(() => {
    buscarBichos();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      {/* [Gemini - Visual] Cores do cabeçalho alinhadas ao tema escuro do index */}
      <Stack.Screen
        options={{
          title: "Meu Bestiario",
          headerStyle: { backgroundColor: "#0F1117" },
          headerTintColor: "#F3F4F6",
        }}
      />

      {/* [Gemini - Visual] Adicionado placeholderTextColor para manter leitura no fundo escuro */}
      <TextInput
        style={styles.campo}
        value={nomeBicho}
        onChangeText={setNomeBicho}
        placeholder="Nome da Criatura:"
        placeholderTextColor="#9CA3AF" // [Gemini - Visual] Cor do placeholder no tema escuro
      />
      <TextInput
        style={styles.campo}
        value={habitatBicho}
        onChangeText={setHabitatBicho}
        placeholder="Onde pode ser encontrado:"
        placeholderTextColor="#9CA3AF" // [Gemini - Visual] Cor do placeholder no tema escuro
      />
      <TextInput
        style={styles.campo}
        value={perigoBicho}
        onChangeText={textoPerigo}
        keyboardType="numeric"
        placeholder="Qual o nivel de perigo de 1 a 5?"
        placeholderTextColor="#9CA3AF" // [Gemini - Visual] Cor do placeholder no tema escuro
      />
      <TextInput
        style={styles.campo}
        value={poderBicho}
        onChangeText={setPoderBicho}
        placeholder="Poder especial:"
        placeholderTextColor="#9CA3AF" // [Gemini - Visual] Cor do placeholder no tema escuro
      />
      <TextInput
        style={styles.campo}
        value={origemBicho}
        onChangeText={setOrigemBicho}
        placeholder="Qual conto/mitologia ele nasceu?"
        placeholderTextColor="#9CA3AF" // [Gemini - Visual] Cor do placeholder no tema escuro
      />

      {/* [Gemini - Visual] Botão estilizado com Pressable (já importado) no mesmo dourado do index */}
      <Pressable style={styles.botaoSalvar} onPress={salvarBichos}>
        <Text style={styles.textoBotaoSalvar}>Salvar Criatura</Text>
      </Pressable>

      <FlatList
        style={styles.lista}
        data={bichos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.containerCard}>
            <View style={styles.infoBicho}>
              <Text style={styles.textoLabel}>
                Nome: <Text style={styles.textoValor}>{item.nome}</Text>
              </Text>
              <Text style={styles.textoLabel}>
                Habitat: <Text style={styles.textoValor}>{item.habitat}</Text>
              </Text>
              <Text style={styles.textoLabel}>
                Perigo: <Text style={styles.textoValor}>{item.perigo}</Text>
              </Text>
              <Text style={styles.textoLabel}>
                Poder: <Text style={styles.textoValor}>{item.poder}</Text>
              </Text>
              <Text style={styles.textoLabel}>
                Origem: <Text style={styles.textoValor}>{item.origem}</Text>
              </Text>
            </View>

            <View style={styles.botoesAcao}>
              {/* [Gemini - Visual] Cor escura no botão editar */}
              <Button title="🖊" color="#2A2F3E" onPress={() => editar(item)} /> 
              <Button title="🗑️" color="#DC2626" onPress={() => excluir(item.id)} />
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

// [Gemini - Visual] StyleSheet atualizado para o tema escuro (grafite + dourado)
const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#0F1117", // [Gemini - Visual] Fundo escuro igual ao index
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  campo: {
    backgroundColor: "#1A1D27", // [Gemini - Visual] Fundo escuro para os inputs
    borderWidth: 1,
    borderColor: "#2A2F3E", // [Gemini - Visual] Borda sutil escura
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: "#F3F4F6", // [Gemini - Visual] Texto claro digitado no input
    marginBottom: 10,
  },

  botaoSalvar: { // [Gemini - Visual] Estilo do botão principal em dourado
    backgroundColor: "#D4A359",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },

  textoBotaoSalvar: { // [Gemini - Visual] Texto escuro em negrito sobre o botão dourado
    color: "#0F1117",
    fontSize: 16,
    fontWeight: "bold",
  },

  lista: {
    flex: 1,
    marginTop: 16,
  },

  containerCard: {
    flexDirection: "row",
    backgroundColor: "#1A1D27", // [Gemini - Visual] Cartão escuro igual ao index
    borderWidth: 1, // [Gemini - Visual] Borda para destacar o card do fundo
    borderColor: "#2A2F3E", // [Gemini - Visual] Cor da borda do card
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "space-between",
  },

  infoBicho: { // [Gemini - Visual] Renomeado de infoCarro para bater com styles.infoBicho usado no card
    flex: 1,
    gap: 3, // [Gemini - Visual] Espaçamento entre as linhas de informação
  },

  textoLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#D4A359", // [Gemini - Visual] Rótulos em dourado para dar destaque
    marginBottom: 2,
  },

  textoValor: {
    fontWeight: "normal",
    color: "#F3F4F6", // [Gemini - Visual] Valores em branco suave para leitura confortável
  },

  botoesAcao: {
    flexDirection: "column",
    gap: 8,
    marginLeft: 12,
  },
});