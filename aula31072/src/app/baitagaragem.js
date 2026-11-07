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

const API_URL = "https://6aee56bda677fe0fc14fde44.mockapi.io/aula/garagem";

export default function Garagem() {
  const [carros, setCarros] = useState([]);
  const [nomeCarro, setNomeCarro] = useState("");
  const [corCarro, setCorCarro] = useState("");
  const [placaCarro, setPlacaCarro] = useState("");
  const [combustivelCarro, setCombustivelCarro] = useState("");
  const [idEditando, setIdEditando] = useState(0);

  async function buscarCarros() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setCarros(dados);
  }

  async function salvarCarro() {
    if (idEditando === 0) {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeCarro,
          cor: corCarro,
          placa: placaCarro,
          combustivel: combustivelCarro,
        }),
      });
    } else {
      await fetch(API_URL + "/" + idEditando, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeCarro,
          cor: corCarro,
          placa: placaCarro,
          combustivel: combustivelCarro,
        }),
      });

      setIdEditando(0);
    }
    setNomeCarro("");
    setCorCarro("");
    setPlacaCarro("");
    setCombustivelCarro("");

    buscarCarros();
  }

  async function excluir(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    buscarCarros();
  }

  async function editar(item) {
    setIdEditando(item.id);
    setNomeCarro(item.nome);
    setCorCarro(item.cor);
    setPlacaCarro(item.placa);
    setCombustivelCarro(item.combustivel);
  }

  useEffect(() => {
    buscarCarros();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Meus Carros" }} />

      <TextInput
        style={styles.campo}
        value={nomeCarro}
        onChangeText={setNomeCarro}
        placeholder="Nome do carro"
      />
      <TextInput
        style={styles.campo}
        value={corCarro}
        onChangeText={setCorCarro}
        placeholder="Cor do carro"
      />
      <TextInput
        style={styles.campo}
        value={placaCarro}
        onChangeText={setPlacaCarro}
        placeholder="Placa do carro"
      />
      <TextInput
        style={styles.campo}
        value={combustivelCarro}
        onChangeText={setCombustivelCarro}
        placeholder="Combustível"
      />

      <Button title="Salvar carro" onPress={salvarCarro} />

      <FlatList
        style={styles.lista}
        data={carros}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.containerCard}>
            <View style={styles.infoCarro}>
              <Text style={styles.textoLabel}>
                Nome: <Text style={styles.textoValor}>{item.nome}</Text>
              </Text>
              <Text style={styles.textoLabel}>
                Cor: <Text style={styles.textoValor}>{item.cor}</Text>
              </Text>
              <Text style={styles.textoLabel}>
                Placa: <Text style={styles.textoValor}>{item.placa}</Text>
              </Text>
              <Text style={styles.textoLabel}>
                Combustível: <Text style={styles.textoValor}>{item.combustivel}</Text>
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