import {View, Text, TouchableOpacity} from 'react-native';

const ProfileScreen = ({navigation}) => {
    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text style={{fontSize: 24, fontWeight: 'bold', marginBottom: 20}}>Profile Screen</Text>
            <TouchableOpacity style={{backgroundColor: '#007bff', padding: 10, borderRadius: 5}} onPress={() => navigation.goBack()}>
                <Text style={{color: '#fff', fontSize: 16}}>Go Back</Text>
            </TouchableOpacity>
        </View>
    );
}   

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f0f0',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    button: {
        backgroundColor: '#007bff',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
        marginVertical: 10,
        elevation: 2,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
export default ProfileScreen;