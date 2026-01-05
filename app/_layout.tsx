import { AuthProvider, useAuth } from "@/context/AuthContext";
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
              router.replace("/dashboard"); 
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
    <AuthGate>

  <Stack />
    </AuthGate>
  </AuthProvider>
  );
}
