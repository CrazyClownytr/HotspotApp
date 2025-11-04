import React, {useEffect, useState} from 'react';
import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from 'react-i18next';


export default function DetailsScreen({ route, navigation }) {
    const { place } = route.params;
    console.log(place);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const { t } = useTranslation();

    useEffect(() => {
        (async () => {
            const dark = await AsyncStorage.getItem('darkMode');
            if (dark !== null) setIsDarkMode(JSON.parse(dark));
        })();
    }, []);

    return (
        <View style={[styles.container, isDarkMode && { backgroundColor: '#000' }]}>
            <Text style={[styles.title, isDarkMode && { color: '#fff' }]}>
                {t(`places.${place.name}`, place.name)}
            </Text>
            <Image source={{ uri: place.image }} style={styles.image} />
            <Text style={isDarkMode && { color: '#fff' }}>
                {t(`cities.${place.city}`, place.city)}, {t(`countries.${place.country}`, place.country)}
            </Text>
            {/*<Text style={isDarkMode && { color: '#fff' }}>Latitude: {place.latitude}</Text>*/}
            {/*<Text style={isDarkMode && { color: '#fff' }}>Longitude: {place.longitude}</Text>*/}
            <Pressable onPress={() => navigation.navigate('Map', { place })}>
                <Text style={{ color: isDarkMode ? 'yellow' : 'blue', marginTop: 10 }}>
                    {t('viewOnMap')}
                </Text>
            </Pressable>

            <Pressable onPress={() => navigation.navigate('Map', {
                place,
                showDirection: true,
            })}>
                <Text style={{ color: isDarkMode ? 'yellow' : 'green', marginTop: 10 }}>
                    {t('showRoute')}
                </Text>
            </Pressable>
        </View>


    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    image: { width: '100%', height: 200, marginBottom: 15, borderRadius: 10 },
});

