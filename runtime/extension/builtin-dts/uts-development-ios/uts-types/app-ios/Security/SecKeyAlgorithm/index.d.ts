import * as CoreFoundation from 'CoreFoundation';
import * as Security from 'Security';

/**
 * The algorithms that cryptographic keys enable.
 */
export class SecKeyAlgorithm{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static rsaSignatureRaw: Security.SecKeyAlgorithm
    static rsaSignatureDigestPKCS1v15Raw: Security.SecKeyAlgorithm
    static rsaSignatureDigestPKCS1v15SHA1: Security.SecKeyAlgorithm
    static rsaSignatureDigestPKCS1v15SHA224: Security.SecKeyAlgorithm
    static rsaSignatureDigestPKCS1v15SHA256: Security.SecKeyAlgorithm
    static rsaSignatureDigestPKCS1v15SHA384: Security.SecKeyAlgorithm
    static rsaSignatureDigestPKCS1v15SHA512: Security.SecKeyAlgorithm
    static rsaSignatureMessagePKCS1v15SHA1: Security.SecKeyAlgorithm
    static rsaSignatureMessagePKCS1v15SHA224: Security.SecKeyAlgorithm
    static rsaSignatureMessagePKCS1v15SHA256: Security.SecKeyAlgorithm
    static rsaSignatureMessagePKCS1v15SHA384: Security.SecKeyAlgorithm
    static rsaSignatureMessagePKCS1v15SHA512: Security.SecKeyAlgorithm
    static rsaSignatureDigestPSSSHA1: Security.SecKeyAlgorithm
    static rsaSignatureDigestPSSSHA224: Security.SecKeyAlgorithm
    static rsaSignatureDigestPSSSHA256: Security.SecKeyAlgorithm
    static rsaSignatureDigestPSSSHA384: Security.SecKeyAlgorithm
    static rsaSignatureDigestPSSSHA512: Security.SecKeyAlgorithm
    static rsaSignatureMessagePSSSHA1: Security.SecKeyAlgorithm
    static rsaSignatureMessagePSSSHA224: Security.SecKeyAlgorithm
    static rsaSignatureMessagePSSSHA256: Security.SecKeyAlgorithm
    static rsaSignatureMessagePSSSHA384: Security.SecKeyAlgorithm
    static rsaSignatureMessagePSSSHA512: Security.SecKeyAlgorithm
    static ecdsaSignatureRFC4754: Security.SecKeyAlgorithm
    static ecdsaSignatureDigestX962: Security.SecKeyAlgorithm
    static ecdsaSignatureDigestX962SHA1: Security.SecKeyAlgorithm
    static ecdsaSignatureDigestX962SHA224: Security.SecKeyAlgorithm
    static ecdsaSignatureDigestX962SHA256: Security.SecKeyAlgorithm
    static ecdsaSignatureDigestX962SHA384: Security.SecKeyAlgorithm
    static ecdsaSignatureDigestX962SHA512: Security.SecKeyAlgorithm
    static ecdsaSignatureMessageX962SHA1: Security.SecKeyAlgorithm
    static ecdsaSignatureMessageX962SHA224: Security.SecKeyAlgorithm
    static ecdsaSignatureMessageX962SHA256: Security.SecKeyAlgorithm
    static ecdsaSignatureMessageX962SHA384: Security.SecKeyAlgorithm
    static ecdsaSignatureMessageX962SHA512: Security.SecKeyAlgorithm
    static rsaEncryptionRaw: Security.SecKeyAlgorithm
    static rsaEncryptionPKCS1: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA1: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA224: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA256: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA384: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA512: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA1AESGCM: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA224AESGCM: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA256AESGCM: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA384AESGCM: Security.SecKeyAlgorithm
    static rsaEncryptionOAEPSHA512AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardX963SHA1AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardX963SHA224AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardX963SHA256AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardX963SHA384AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardX963SHA512AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorX963SHA1AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorX963SHA224AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorX963SHA256AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorX963SHA384AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorX963SHA512AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardVariableIVX963SHA224AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardVariableIVX963SHA256AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardVariableIVX963SHA384AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionStandardVariableIVX963SHA512AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorVariableIVX963SHA224AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorVariableIVX963SHA256AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorVariableIVX963SHA384AESGCM: Security.SecKeyAlgorithm
    static eciesEncryptionCofactorVariableIVX963SHA512AESGCM: Security.SecKeyAlgorithm
    static ecdhKeyExchangeStandard: Security.SecKeyAlgorithm
    static ecdhKeyExchangeStandardX963SHA1: Security.SecKeyAlgorithm
    static ecdhKeyExchangeStandardX963SHA224: Security.SecKeyAlgorithm
    static ecdhKeyExchangeStandardX963SHA256: Security.SecKeyAlgorithm
    static ecdhKeyExchangeStandardX963SHA384: Security.SecKeyAlgorithm
    static ecdhKeyExchangeStandardX963SHA512: Security.SecKeyAlgorithm
    static ecdhKeyExchangeCofactor: Security.SecKeyAlgorithm
    static ecdhKeyExchangeCofactorX963SHA1: Security.SecKeyAlgorithm
    static ecdhKeyExchangeCofactorX963SHA224: Security.SecKeyAlgorithm
    static ecdhKeyExchangeCofactorX963SHA256: Security.SecKeyAlgorithm
    static ecdhKeyExchangeCofactorX963SHA384: Security.SecKeyAlgorithm
    static ecdhKeyExchangeCofactorX963SHA512: Security.SecKeyAlgorithm
}