import {View} from 'react-native';
import AppText from '../atoms/AppText';
import IconButton from '../atoms/IconButton';
import {colors} from '../../theme/colors';
export default function Header({title, onPress}) {
    return (
        <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.divider, }}>
            <IconButton onPress={onPress} />
            <AppText title>{title}</AppText>
            <View style={{width: 32}} />
        </View>
    );
}