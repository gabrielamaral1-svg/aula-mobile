import { Link, Stack } from "expo-router";
import { ScrollView, StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  
  
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <View style={styles.corDeFundo}>
       <View style={styles.caixaMaior}></View>
    <View style={styles.caixaMenor}>
  <Image 
 source={require('../../assets/favicon.png')} 
  style={styles.logo}
 />        
    </View>
       <View>
          <Text style={styles.textoAzul}>Olá Explorador</Text>
          <Text style={styles.textoAzul}>Bem Vindo</Text>
    </View>         
      </View>
        <View style={styles.caixaO}></View>
      <View>       
      </View>

      <Stack.Screen options={{ title: "Explorar, catalogar e conter" }} />
   
      <View style={styles.cartao}>
        <Text style={styles.cartaoTitulo}>bestiario</Text>             
        <Link href="/bestiario" style={styles.link}>
         ver bestiario
        </Link>
      </View>

    </SafeAreaView> 
);
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 13,
      
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#D9DDE3",
  },

  saudacao: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },

  subtitulo: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },

  cartao: {
    backgroundColor: "#F1F3F6",
    borderRadius: 18,
    padding: 20,
    marginBottom: 12,
    gap: 16,
  },

  cartaoTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  detalhe: {
    fontSize: 14,
    color: "#374151",
  },

  link: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2354D6",
    marginTop: 4,
  },

  textoAzul: {
    color: "#080505",
    fontSize: 20,
  },

  textoLaranja: {
    color: "#FFA500",
  },

  corDeFundo: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    height: 100,
  },

  caixaMaior: {
    gap: 30,
  },

caixaMenor: {
    borderColor: "rgb(250, 248, 248)",
    
    width: 90,
    height: 90,
    backgroundColor: "#ffffff",
    borderRadius: 50,
  },

   caixaO: {

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 0,
  },

  logo: { 
  width: "90%", 
  height: "90%", 
   
  alignItems: "center",  
  
}

  });

