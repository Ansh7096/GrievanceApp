import React from 'react';
import { SafeAreaView, StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
    return (
        <SafeAreaView style={styles.container}>
            <WebView
                source={{ uri: 'https://gmp-user-ui41.vercel.app' }} // Replace with your real deployed URL
                startInLoadingState={true}
                renderLoading={() => <ActivityIndicator style={{ flex: 1 }} />}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    }
});
