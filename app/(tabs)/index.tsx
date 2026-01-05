import ProductCard from "@/components/ProductCard";
import { Product } from "@/data/types/Product";
import { getProducts } from "@/lib/appwrite";
import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.log("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}
