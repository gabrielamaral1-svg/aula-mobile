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
      <Stack.Screen options={{ title: "Meu Bestiario" }} />

      <TextInput
        style={styles.campo}
        value={nomeBicho}
        onChangeText={setNomeBicho}
        placeholder="Nome da Criatura:"
      />
      <TextInput
        style={styles.campo}
        value={habitatBicho}
        onChangeText={setHabitatBicho}
        placeholder="Onde pode ser encontrado:"
      />
      <TextInput
        style={styles.campo}
        value={perigoBicho}
        onChangeText={textoPerigo}
        keyboardType="numeric"
         placeholder="Qual o nivel de perigo de 1 a 5?"
      />
      <TextInput
        style={styles.campo}
        value={poderBicho}
        onChangeText={setPoderBicho}
        placeholder="Poder especial:"
      />

      <TextInput
        style={styles.campo}
        value={origemBicho}
        onChangeText={setOrigemBicho}
        placeholder="Qual conto/mitologia ele nasceu?"
      />

      <Button title="Salvar Criatura" onPress={salvarBichos} />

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
              <Button title="🖊" onPress={() => editar(item)} />
              <Button title="🗑️" color="#DC2626" onPress={() => excluir(item.id)} />
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  campo: {
    borderWidth: 1,
    borderColor: "#D9DDE3",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#111827",
    marginBottom: 12,
  },

  lista: {
    flex: 1,
    marginTop: 16,
  },

  containerCard: {
    flexDirection: "row",
    backgroundColor: "#F1F3F6",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "space-between",
  },

  infoCarro: {
    flex: 1,
  },

  textoLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 2,
  },

  textoValor: {
    fontWeight: "normal",
    color: "#111827",
  },

  botoesAcao: {
    flexDirection: "column",
    gap: 8,
    marginLeft: 12,
  },
});
