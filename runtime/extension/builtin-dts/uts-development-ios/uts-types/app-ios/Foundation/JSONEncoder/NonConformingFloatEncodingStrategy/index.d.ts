export namespace JSONEncoder{
    /**
     * The strategies for encoding nonconforming floating-point numbers, also known as IEEE 754 exceptional values.
     */
    export enum NonConformingFloatEncodingStrategy{
        throw,
        convertToString,
    }
}