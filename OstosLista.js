import { StyleSheet, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as SQLite from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Button, IconButton, MD3Colors, TextInput, Text, Divider } from 'react-native-paper';

const database = SQLite.openDatabaseSync('shoppingdb');

export default function OstosLista() {

    const [product, setProduct] = useState('');
    const [amount, setAmount] = useState('');
    const [purchase, setPurchase] = useState([]);

    const initialize = async () => {
        try {
            await database.execAsync(`CREATE TABLE IF NOT EXISTS shopping (id INTEGER PRIMARY KEY NOT NULL, amount TEXT, product TEXT);
         `);
            await updateList();
        } catch (error) {
            console.error(`Could not open database`, error)
        }
    }


    const saveItem = async () => {
        try {
            await database.runAsync(
                'INSERT INTO shopping (product, amount) VALUES (?, ?)',
                product,
                amount
            );
            await updateList();
            setProduct("");
            setAmount("");
        } catch (error) {
            console.error('Could not add item', error);
        }
    };

    const updateList = async () => {
        try {
            const list = await database.getAllAsync('SELECT * from shopping');
            setPurchase(list);
        } catch (error) {
            console.error('Could not get items', error)
        }
    }

    const deleteItem = async (id) => {
        try {
            await database.runAsync('DELETE FROM shopping WHERE ID=?', id)
            await updateList();
        } catch (error) {
            console.error('Could not delete item', error)
        }
    }

    useEffect(() => { initialize() }, []);


    return (
        <SafeAreaView style={styles.container}>

            <TextInput
                mode="outlined"
                label="Tuote"
                value={product}
                onChangeText={product => setProduct(product)}
            />

            <TextInput
                mode="outlined"
                label='Määrä'
                onChangeText={amount => setAmount(amount)}
                value={amount} />

            <View style={styles.button}>
                <Button icon="content-save" mode="contained-tonal" onPress={saveItem} title="Save" > Tallenna </Button>
            </View>

            <FlatList
                data={purchase}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) =>

                    <View style={styles.itemRow}>

                        <View style={{ flex: 1 }}>
                            <Text variant="titleLarge"  >{item.product}</Text>
                            <Text variant="bodyMedium">{item.amount}</Text>
                            <Divider />
                        </View>

                        <IconButton icon="delete" iconColor={MD3Colors.error50} mode="outlined" onPress={() => deleteItem(item.id)} />

                    </View>
                }
            />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 10,
        backgroundColor: '#fff',
    },

    button: {
        marginTop: 20,
        width: 150,
        alignSelf: 'center',
        marginBottom: 10,
    },

    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 5,
        paddingVertical: 5,
    },
});