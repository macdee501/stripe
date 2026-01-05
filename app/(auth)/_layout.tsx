import ProtectedRoute from "@/context/ProtectedRoute";
import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <ProtectedRoute>
      <Stack />
    </ProtectedRoute>
  );
}
