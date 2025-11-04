import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';

export default function MapScreen({ route }) {
    const { place, showDirection } = route.params;
    const [currentLocation, setCurrentLocation] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const watchId = useRef(null);

    useEffect(() => {
        if (showDirection) {
            const requestLocation = async () => {
                const { granted } = await Location.requestForegroundPermissionsAsync();
                if (!granted) {
                    setErrorMsg('Geen toegang tot locatie');
                    return;
                }

                try {
                    watchId.current = await Location.watchPositionAsync(
                        {
                            accuracy: Location.Accuracy.High,
                            distanceInterval: 10,
                        },
                        (location) => {
                            setCurrentLocation({
                                latitude: location.coords.latitude,
                                longitude: location.coords.longitude,
                            });
                        }
                    );
                } catch (err) {
                    console.error(err);
                    setErrorMsg('Fout bij ophalen locatie');
                }
            };

            requestLocation();

            return () => {
                if (watchId.current) watchId.current.remove();
            };
        }
    }, [showDirection]);

    const mapRegion = currentLocation && showDirection
        ? {
            latitude: (currentLocation.latitude + place.latitude) / 2,
            longitude: (currentLocation.longitude + place.longitude) / 2,
            latitudeDelta: Math.abs(currentLocation.latitude - place.latitude) * 2 || 0.01,
            longitudeDelta: Math.abs(currentLocation.longitude - place.longitude) * 2 || 0.01,
        }
        : {
            latitude: place.latitude,
            longitude: place.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        };

    return (
        <View style={styles.container}>
            {errorMsg ? (
                <Text style={styles.errorText}>{errorMsg}</Text>
            ) : (
                <MapView style={styles.map} region={mapRegion} showsUserLocation={showDirection}>

                    <Marker
                        coordinate={{ latitude: place.latitude, longitude: place.longitude }}
                        title={place.name}
                        description={`${place.city}, ${place.country}`}
                    />

                    {showDirection && currentLocation && (
                        <Polyline
                            coordinates={[
                                currentLocation,
                                { latitude: place.latitude, longitude: place.longitude },
                            ]}
                            strokeColor="blue"
                            strokeWidth={4}
                        />
                    )}
                </MapView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { flex: 1 },
    errorText: { textAlign: 'center', marginTop: 50, color: 'red' },
});
