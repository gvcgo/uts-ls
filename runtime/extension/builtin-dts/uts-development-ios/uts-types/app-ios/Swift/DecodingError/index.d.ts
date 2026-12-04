/**
 * An error that occurs during the decoding of a value.
 */
export enum DecodingError{
    typeMismatch,
    valueNotFound,
    keyNotFound,
    dataCorrupted,
}