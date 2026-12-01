import {View} from 'react-native';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import AppText from '../atoms/AppText';
import {colors} from '../../theme/colors';
export default function InfoRow({icon, title, value}) {
    return (
        <View style={{flexDirection: 'row', alignItems: 'center', marginVertical: 12}}>
            <MaterialCommunityIcons name={icon} size={28} color={colors.accent} />
            <AppText style={{marginLeft: 14, flexShrink: 1 }}>{text}</AppText>
        </View>
    );
}