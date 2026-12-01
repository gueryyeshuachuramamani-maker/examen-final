import { Image } from 'react-native';
export default function Illustration() {
  return <Image source={require('../../../assets/contact.png')} style={{ width: '100%', height: 280 }} resizeMode="contain" />;
}