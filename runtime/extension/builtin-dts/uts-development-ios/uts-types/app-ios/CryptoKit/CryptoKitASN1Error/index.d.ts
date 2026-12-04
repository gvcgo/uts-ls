/**
 * Errors from decoding ASN.1 content.
 */
export enum CryptoKitASN1Error{
    invalidFieldIdentifier,
    unexpectedFieldType,
    invalidObjectIdentifier,
    invalidASN1Object,
    invalidASN1IntegerEncoding,
    truncatedASN1Field,
    unsupportedFieldLength,
    invalidPEMDocument,
}