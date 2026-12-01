import {TouchableOpacity} from 'react-native';
import {FontAwesome} from '@expo/vector-icons';
export default function SocialIcon({name, color}) {
    return (
        <TouchableOpacity style={{width: 50, height: 50, borderRadius: 25, backgroundColor: color, alignItems: 'center', justifyContent: 'center'}}>
            <FontAwesome name={name} size={22} color="#fff" />
        </TouchableOpacity>
    );
}