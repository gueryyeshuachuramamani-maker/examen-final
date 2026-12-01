import { SafeAreaView, ScrollView } from 'react-native';
export default function ContactTemplate({ header, illustration, info }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingTop: 30 }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 24 }}>
        {header}{illustration}{info}
      </ScrollView>
    </SafeAreaView>
  );
}