import { Stack } from "expo-router";
import "../global.css";
import { CartProvider } from "./context/CartContext";
import { SettingsProvider } from "./context/SettingsContext";

export default function RootLayout() {
  return (
    <SettingsProvider>
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </CartProvider>
    </SettingsProvider>
  );
}
