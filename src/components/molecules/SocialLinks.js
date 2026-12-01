import { View } from 'react-native';
import SocialIcon from '../atoms/SocialIcon';
import { colors } from '../../theme/colors';
export default function SocialLinks() {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 30, marginTop: 24 }}>
      <SocialIcon name="twitter" color={colors.twitter} />
      <SocialIcon name="facebook" color={colors.facebook} />
      <SocialIcon name="instagram" color={colors.instagram} />
    </View>
  );
}