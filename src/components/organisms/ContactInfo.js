import { View } from 'react-native';
import InfoRow from '../molecules/InfoRow';
import SocialLinks from '../molecules/SocialLinks';
export default function ContactInfo() {
  return (
    <View>
      <InfoRow icon="location-on" text="Connaught Place, Delhi, 110001" />
      <InfoRow icon="access-time-filled" text="08-00 to 22-00 ,  All days of week" />
      <InfoRow icon="phone" text="1800-420-8400" />
      <SocialLinks />
    </View>
  );
}