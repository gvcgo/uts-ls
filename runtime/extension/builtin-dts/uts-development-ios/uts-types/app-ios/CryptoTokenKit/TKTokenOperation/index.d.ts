/**
 * Operations that can be performed with a token's keys and certificates.
 */
export enum TKTokenOperation{
    none,
    readData,
    signData,
    decryptData,
    performKeyExchange,
}