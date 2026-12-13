# Copy picked product images into persistent app storage

Image picker URIs can point to temporary cache locations that the OS clears between app restarts. Instead of storing the raw picker URI in `AsyncStorage`, we copy each selected image into a dedicated directory inside Expo's persistent document storage and store that local URI with the product record. Deleting a product also removes its persisted image file so orphaned media files do not accumulate.

## Considered Options

- **Store raw picker URI**: Rejected because cache files may be evicted after closing and reopening the app, breaking product images.
- **Base64 inside AsyncStorage**: Rejected because large images inflate `AsyncStorage` payloads and risk hitting Android storage limits.
- **Copy to app document directory via `expo-file-system`**: Selected because files persist across restarts without bloating `AsyncStorage`.
