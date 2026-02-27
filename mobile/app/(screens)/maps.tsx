import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';

export default function Maps() {
    const [region, setRegion] = useState<Region>({
        latitude: 14.5995, // Manila latitude
        longitude: 120.9842, // Manila longitude
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
    });

    return (
        <View style={styles.container}>
            {/* <MapView
                provider={PROVIDER_GOOGLE} // Optional: use Google Maps
                style={styles.map}
                region={region}
                onRegionChangeComplete={(newRegion) => setRegion(newRegion)}
            >
                <Marker
                    coordinate={{ latitude: region.latitude, longitude: region.longitude }}
                    title="Marker"
                    description="This is your location"
                />
            </MapView> */}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
});
