export namespace JSONDecoder{
    /**
     * The strategies for encoding nonconforming floating-point numbers, also known as IEEE 754 exceptional values.
     */
    export enum NonConformingFloatDecodingStrategy{
        throw,
        convertFromString,
    }
}