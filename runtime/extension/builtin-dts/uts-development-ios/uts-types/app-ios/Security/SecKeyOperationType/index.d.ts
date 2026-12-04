/**
 * The types of operations that you can use a cryptographic key to perform.
 */
export enum SecKeyOperationType{
    sign,
    verify,
    encrypt,
    decrypt,
    keyExchange,
}