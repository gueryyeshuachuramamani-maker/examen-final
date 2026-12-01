import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
export default function IconButton({ onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ width: 32, height: 32, borderRadius: 4, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name="chevron-back" size={22} color="#fff" />
    </TouchableOpacity>
  );
}