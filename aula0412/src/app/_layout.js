import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <SafeAreaProvider>
      {/* O Stack empilha as telas: abrir uma põe em cima, voltar tira do
          topo. O botão de voltar e a animação vêm de graça. */}
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0F1117" }, // [Gemini - Visual] Fundo escuro padrão no cabeçalho de todas as telas
          headerTintColor: "#D4A359", // [Gemini - Visual] Cor dourada no botão de voltar e ícones do cabeçalho
          headerTitleStyle: { fontWeight: "bold", color: "#F3F4F6" }, // [Gemini - Visual] Título em branco suave e negrito
          headerShadowVisible: false, // [Gemini - Visual] Remove a linha/sombra clara abaixo do cabeçalho
          contentStyle: { backgroundColor: "#0F1117" }, // [Gemini - Visual] Evita flash branco durante a animação de troca de tela
        }}
      />
    </SafeAreaProvider>
  );
}