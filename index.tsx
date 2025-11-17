import React from 'react';
import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Categories from '@/components/Categories'; // ou '@/components/Categories' si tu as configuré un alias
import FeaturedProducts from '@/components/FeaturedProducts';
import PromotionalBanner from '@/components/PromotionalBanner';
import ValuesSection from '@/components/ValuesSection';


const App = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 }}>
          Explorer par catégorie
        </Text>

        {/* 🧩 Composant Categories */}
        <Categories />
        <FeaturedProducts />
        <PromotionalBanner />
        <ValuesSection />
      </ScrollView>
    </SafeAreaView>
  );
};

export default App;
