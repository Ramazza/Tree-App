import { Href, useRouter } from 'expo-router';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

type Props = {
  route: Href;
};

export default function AddButton({route}: Props) {
    const router = useRouter();

    return(
        <View>
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push(route)}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    
  },

  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: "#4CAF50",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },

  fabText: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: 'bold',
  },
});