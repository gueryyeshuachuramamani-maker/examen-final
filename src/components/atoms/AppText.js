import { Text } from 'react-native';
export default function AppText({ title, style, children }) {
  return <Text style={[{ fontSize: title ? 22 : 20, fontWeight: title ? '700' : '400' }, style]}>{children}</Text>;
}