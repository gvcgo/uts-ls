export namespace MLModelError{
    /**
     * The categories of model-specific errors.
     */
    export enum Code{
        generic,
        featureType,
        io,
        customLayer,
        customModel,
        update,
        parameters,
        modelDecryptionKeyFetch,
        modelDecryption,
        modelCollection,
    }
}