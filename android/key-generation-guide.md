# Android App Signierung - Anleitung

## 1. Keystore erstellen

Führen Sie diesen Befehl im Terminal aus, um einen Keystore zu erstellen:

```bash
keytool -genkey -v -keystore ki-bildgenerator-release-key.keystore -alias ki-bildgenerator -keyalg RSA -keysize 2048 -validity 10000
```

**Wichtige Informationen:**
- Verwenden Sie ein starkes Passwort
- Notieren Sie sich alle Eingaben (Name, Organisation, etc.)
- Bewahren Sie den Keystore sicher auf - er wird für alle zukünftigen Updates benötigt

## 2. Gradle-Konfiguration

Erstellen Sie eine Datei `android/key.properties`:

```properties
storePassword=IHR_KEYSTORE_PASSWORT
keyPassword=IHR_KEY_PASSWORT
keyAlias=ki-bildgenerator
storeFile=../ki-bildgenerator-release-key.keystore
```

## 3. Build.gradle anpassen

Die `android/app/build.gradle` muss für Release-Builds konfiguriert werden:

```gradle
android {
    ...
    signingConfigs {
        release {
            if (project.hasProperty('android.injected.signing.store.file')) {
                storeFile file(project.property('android.injected.signing.store.file'))
                storePassword project.property('android.injected.signing.store.password')
                keyAlias project.property('android.injected.signing.key.alias')
                keyPassword project.property('android.injected.signing.key.password')
            } else {
                def keystorePropertiesFile = rootProject.file("key.properties")
                if (keystorePropertiesFile.exists()) {
                    def keystoreProperties = new Properties()
                    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
                    storeFile file(keystoreProperties['storeFile'])
                    storePassword keystoreProperties['storePassword']
                    keyAlias keystoreProperties['keyAlias']
                    keyPassword keystoreProperties['keyPassword']
                }
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

## 4. Release APK erstellen

```bash
cd android
./gradlew assembleRelease
```

Die signierte APK finden Sie unter:
`android/app/build/outputs/apk/release/app-release.apk`

## 5. AAB (Android App Bundle) erstellen

Für den Play Store wird AAB empfohlen:

```bash
cd android
./gradlew bundleRelease
```

Die AAB-Datei finden Sie unter:
`android/app/build/outputs/bundle/release/app-release.aab`

## 6. Sicherheitshinweise

⚠️ **WICHTIG:**
- Keystore niemals verlieren - ohne ihn können Sie keine Updates veröffentlichen
- Keystore-Passwort sicher aufbewahren
- key.properties nicht in Git committen
- Backup des Keystores an sicherem Ort aufbewahren
