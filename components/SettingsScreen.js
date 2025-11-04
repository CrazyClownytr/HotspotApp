import React, { useEffect, useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { Picker } from '@react-native-picker/picker';
import '../languages/i18n';

export default function SettingsScreen({ navigation }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState('en');
    const { t, i18n } = useTranslation();

    useEffect(() => {
        const loadSettings = async () => {
            const dark = await AsyncStorage.getItem('darkMode');
            const lang = await AsyncStorage.getItem('language');

            if (dark !== null) setIsDarkMode(JSON.parse(dark));
            if (lang !== null) {
                setSelectedLanguage(lang);
                i18n.changeLanguage(lang);
            }
        };
        loadSettings();
    }, []);

    const toggleDarkMode = async () => {
        const newValue = !isDarkMode;
        setIsDarkMode(newValue);
        await AsyncStorage.setItem('darkMode', JSON.stringify(newValue));
    };

    const changeLanguage = async (lang) => {
        setSelectedLanguage(lang);
        i18n.changeLanguage(lang);
        await AsyncStorage.setItem('language', lang);
    };

    const pickerStyles = {
        width: 230,
        color: isDarkMode ? '#fff' : '#000',
        backgroundColor: isDarkMode ? '#fff' : '#eee',
    };

    return (
        <View style={[styles.container, isDarkMode && { backgroundColor: '#000' }]}>
            <Text style={[styles.text, isDarkMode && { color: '#fff' }]}>{t('darkMode')}</Text>
            <Switch value={isDarkMode} onValueChange={toggleDarkMode} />

            <Text style={[styles.text, { marginTop: 20 }, isDarkMode && { color: '#fff' }]}>Taal / Language / Idioma</Text>
            <Picker
                selectedValue={selectedLanguage}
                style={pickerStyles}
                dropdownIconColor={isDarkMode ? '#fff' : '#000'}
                onValueChange={changeLanguage}
            >
                <Picker.Item label="English" value="en" />
                <Picker.Item label="Nederlands" value="nl" />
                <Picker.Item label="Español" value="es" />
            </Picker>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { fontSize: 18, color: '#333' },
});
