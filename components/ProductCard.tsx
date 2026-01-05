import { useCart } from "@/context/CartContext";
import { Product } from "@/data/types/Product";
import React from "react";
import { View, Text, Image, StyleSheet, Button } from "react-native";

export default function ProductCard({ product }: { product: Product }) {
  
  const {addToCart}= useCart();
  
  
  return (
    <View style={styles.card}>
     
      <Text style={styles.name}>{product.productName}</Text>
      <Text style={styles.price}>R{product.productPrice}</Text>
      <Button
      title="Add to Cart"
      onPress={() => addToCart(product)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 8,
    borderRadius: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    fontSize: 14,
    color: "green",
  },
});
