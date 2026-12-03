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

export default function Bestiario() {
  const [bicho, setBicho] = useState([]);
  const [nomeBicho, setNomeBicho] = useState("");
  const [habitatBicho, setHabitatBicho] = useState("");
  const [perigoBicho, setPerigoBicho] = useState("");
  const [poderBicho, setPoderBicho] = useState(0);
  const [origemBicho, setOrigemBicho] = useState("");
  const [idEditando, setIdEditando] = useState(0);

  async function buscarBichos() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setBicho(dados);
  }

  async function salvarBichos() {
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
