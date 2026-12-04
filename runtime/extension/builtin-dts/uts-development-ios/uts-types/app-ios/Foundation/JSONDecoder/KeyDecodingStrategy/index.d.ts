export namespace JSONDecoder{
    /**
     * The values that determine how to decode a type’s coding keys from JSON keys.
     */
    export enum KeyDecodingStrategy{
        useDefaultKeys,
        convertFromSnakeCase,
        custom,
    }
}