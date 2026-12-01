import {touchableOpacity} from 'react-native';
import {ionicons} from '@expo/vector-icons';
import {colors} from '../../theme/colors';
export default function IconButton({onPress}) {
    return (
        <touchableOpacity onPress={onPress}> style={{width: 32, height: 32, borderRadius: 4, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center'}}>
            <ionicons name="add" size={24} color={colors.white} />
        </touchableOpacity>
    );
}