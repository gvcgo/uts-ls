export namespace JSONEncoder{
    /**
     * The values that determine how to encode a type's coding keys as JSON keys.
     */
    export enum KeyEncodingStrategy{
        useDefaultKeys,
        convertToSnakeCase,
        custom,
    }
}