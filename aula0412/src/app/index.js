import { Link, Stack } from "expo-router";
import { ScrollView, StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      {/* [Gemini - Visual] Cores do cabeçalho nativo ajustadas para combinar com o tema escuro */}
      <Stack.Screen
        options={{
          title: "Explorar, catalogar e conter",
          headerStyle: { backgroundColor: "#0F1117" },
          headerTintColor: "#F3F4F6",
        }}
      />

      {/* [Gemini - Visual] Cabeçalho reorganizado em um cartão com avatar circular e textos alinhados */}
      <View style={styles.corDeFundo}>
        <View style={styles.caixaMenor}>
          <Image
            source={require("../../assets/perfil.webp")}
            style={styles.logo}
          />
        </View>

        <View style={styles.caixaMaior}>
          <Text style={styles.saudacao}>Olá, Explorador</Text>
          <Text style={styles.subtitulo}>Bem-vindo ao arquivo de campo</Text>
        </View>
      </View>

      {/* [Gemini - Visual] Linha divisória sutil para separar o cabeçalho do conteúdo */}
      <View style={styles.caixaO} />

      {/* [Gemini - Visual] Cartão principal do Bestiário com destaque visual e link estilizado como botão */}
      <View style={styles.cartao}>
        <Text style={styles.cartaoTitulo}>Bestiário</Text>
        <Text style={styles.detalhe}>
          Acesse o catálogo completo de criaturas registradas, seus habitats e
          níveis de perigo.
        </Text>
        <Link href="/bestiario" style={styles.link}>
          Ver Bestiário →
        </Link>
      </View>
    </SafeAreaView>
  );
}

// [Gemini - Visual] Paleta escura (grafite + dourado), espaçamentos, bordas e tipografia ajustados
const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#0F1117",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  corDeFundo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1D27",
    borderRadius: 18,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: "#2A2F3E",
  },

  caixaMenor: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#0F1117",
    borderWidth: 2,
    borderColor: "#D4A359",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  logo: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  caixaMaior: {
    flex: 1,
    gap: 4,
  },

  saudacao: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#F3F4F6",
  },

  subtitulo: {
    fontSize: 14,
    color: "#9CA3AF",
  },

  caixaO: {
    height: 1,
    backgroundColor: "#2A2F3E",
    marginVertical: 20,
  },

  cartao: {
    backgroundColor: "#1A1D27",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#2A2F3E",
    gap: 12,
  },

  cartaoTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#D4A359",
    letterSpacing: 0.5,
  },

  detalhe: {
    fontSize: 14,
    color: "#9CA3AF",
    lineHeight: 20,
  },

  link: {
    marginTop: 6,
    backgroundColor: "#D4A359",
    color: "#0F1117",
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    paddingVertical: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
});