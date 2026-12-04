/**
 * The result of one Unicode decoding step.
 */
export enum UnicodeDecodingResult{
    scalarValue,
    emptyInput,
    error,
}