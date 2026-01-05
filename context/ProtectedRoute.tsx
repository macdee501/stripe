// src/auth/ProtectedRoute.tsx
import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useAuth } from './AuthContext';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (!user) {
    return (
      <View>
        <Text>You must be logged in to view this page.</Text>
      </View>
    );
  }

  return <>{children}</>;
}
