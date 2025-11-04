import React, { useEffect, useState } from 'react';
import {View, Text, FlatList, ActivityIndicator, StyleSheet, Pressable, Image} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';


export default function HomeScreen({ navigation }) {
    const [hotspots, setHotspots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const { t } = useTranslation();

    useFocusEffect(
        React.useCallback(() => {
            const loadSettings = async () => {
                try {
                    const localIsDarkModeString = await AsyncStorage.getItem('darkMode');
                    if (localIsDarkModeString !== null) {
                        setIsDarkMode(JSON.parse(localIsDarkModeString));
                    }
                } catch (error) {
                    console.error("Fout bij laden instellingen:", error);
                }
            };

            loadSettings();
        }, [])
    );

    useEffect(() => {
        fetchData();
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        try {
            const jsonValue = await AsyncStorage.getItem('favorites');
            if (jsonValue != null) {
                setFavorites(JSON.parse(jsonValue));
            }
        } catch (e) {
            console.error('Fout bij laden favorieten:', e);
        }
    };
    const toggleFavorite = async (placeName) => {
        try {
            let updatedFavorites;
            if (favorites.includes(placeName)) {
                updatedFavorites = favorites.filter(name => name !== placeName);
            } else {
                updatedFavorites = [...favorites, placeName];
            }

            setFavorites(updatedFavorites);
            await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        } catch (e) {
            console.error('Fout bij opslaan favoriet:', e);
        }
    };

    const fetchData = async () => {
        try {
            const response = await fetch('https://stud.hosted.hr.nl/1070054/HotSpotApp/Data/PlacesData.json', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                }
            });
            const data = await response.json();
            // console.log("GEFETCHTE DATA", data);
            setHotspots(data.places);
        } catch (error) {
            console.error('Error fetching hotspots:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    const handlePress = (place) => {
        navigation.navigate('Details', { place });
    };


    return (

        <View style={[styles.container, isDarkMode && { backgroundColor: '#000' }]}>
            <FlatList
                data={hotspots}
                keyExtractor={(item) => item.name}
                renderItem={({ item }) => (
                    <Pressable onPress={() => handlePress(item)}>
                        <View style={styles.item}>
                            <Image source={{ uri: item.image }} style={styles.image} />
                            <Text style={[styles.title, isDarkMode && { color: '#fff' }]}>
                                {t(`places.${item.name}`)} {favorites.includes(item.name) ? '❤️' : ''}
                            </Text>
                            <Pressable onPress={() => toggleFavorite(item.name)}>
                                <Text style={{ color: isDarkMode ? 'yellow' : 'blue', marginTop: 5 }}>
                                    {favorites.includes(item.name) ? t('removeFromFavorites') : t('addToFavorites')}
                                </Text>
                            </Pressable>
                        </View>
                    </Pressable>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    item: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#ddd' },
    title: { fontSize: 18 },
    image: {
        width: 100,
        height: 100,
        marginBottom: 10,
        borderRadius: 10,
    }

});
