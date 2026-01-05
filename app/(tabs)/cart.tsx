// app/(tabs)/cart.tsx
import PaymentButton from "@/components/PaymentButton";
import { useCart } from "@/context/CartContext";
import React from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";

export default function CartScreen() {
    // Access cart context
  const { cart, removeFromCart, clearCart } = useCart();

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.productPrice * item.quantity,
    0
  );

  return (

    // Render cart items
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      {cart.length === 0 ? (
        <Text>Your cart is empty.</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.$id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.name}>
                  {item.productName} x {item.quantity}
                </Text>
                <Text style={styles.price}>R{item.productPrice}</Text>
                <Button
                  title="Remove"
                  onPress={() => removeFromCart(item.$id)}
                />
              </View>
            )}
          />
          <Text style={styles.total}>Total: R{total}</Text>
          <Button title="Clear Cart" onPress={clearCart} />
            <PaymentButton/>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  name: { fontSize: 16 },
  price: { fontSize: 14, color: "green" },
  total: { fontSize: 18, fontWeight: "bold", marginTop: 16 },
});
