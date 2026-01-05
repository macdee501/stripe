import { AuthProvider, useAuth } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

function AuthGate({ children }: { children: React.ReactNode }) 
{ 
  const { user, loading } = useAuth(); 
  const router = useRouter(); 
  
  useEffect(() => 
    { 
      if (!loading)
        { 
          if (user) 
            { 
              router.replace("/(tabs)"); 
            } 
            else 
              { 
                router.replace("/login");
              } 
            } 
          }, [user, loading]); 
          
          if (loading) 
            { 
              return ( 
              <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}> <ActivityIndicator size="large" /> 
              </View> ); 
              } 
              
            return <>{children}</>; 
          
          }


export default function RootLayout() {
  



  return (
  <AuthProvider>
    <CartProvider>
    <AuthGate>
      <Stack />
    </AuthGate>
    </CartProvider>
  </AuthProvider>
  );
}
