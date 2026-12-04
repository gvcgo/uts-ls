export * from "./tls_protocol_version_t"
export * from "./tls_ciphersuite_t"
export * from "./tls_ciphersuite_group_t"
export * from "./SecTrustResultType"
export * from "./SecTrust"
export * from "./SecPolicy"
export * from "./SecPadding"
export * from "./SecKeyOperationType"
export * from "./SecKeyKeyExchangeParameter"
export * from "./SecKeyAlgorithm"
export * from "./SecKey"
export * from "./SecIdentity"
export * from "./SecCertificate"
export * from "./SecAccessControlCreateFlags"
export * from "./SecAccessControl"
export * from "./SSLProtocol"
export * from "./SSLCiphersuiteGroup"
export * from "./OS_sec_trust"
export * from "./OS_sec_protocol_options"
export * from "./OS_sec_protocol_metadata"
export * from "./OS_sec_object"
export * from "./OS_sec_identity"
export * from "./OS_sec_certificate"

import * as Dispatch from 'Dispatch';
import * as CoreFoundation from 'CoreFoundation';
import * as Security from 'Security';
import * as Swift from 'Swift';

export var SSL_DHE_DSS_EXPORT_WITH_DES40_CBC_SHA: Swift.UInt16
export var SSL_DHE_DSS_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var SSL_DHE_DSS_WITH_DES_CBC_SHA: Swift.UInt16
export var SSL_DHE_RSA_EXPORT_WITH_DES40_CBC_SHA: Swift.UInt16
export var SSL_DHE_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var SSL_DHE_RSA_WITH_DES_CBC_SHA: Swift.UInt16
export var SSL_DH_DSS_EXPORT_WITH_DES40_CBC_SHA: Swift.UInt16
export var SSL_DH_DSS_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var SSL_DH_DSS_WITH_DES_CBC_SHA: Swift.UInt16
export var SSL_DH_RSA_EXPORT_WITH_DES40_CBC_SHA: Swift.UInt16
export var SSL_DH_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var SSL_DH_RSA_WITH_DES_CBC_SHA: Swift.UInt16
export var SSL_DH_anon_EXPORT_WITH_DES40_CBC_SHA: Swift.UInt16
export var SSL_DH_anon_EXPORT_WITH_RC4_40_MD5: Swift.UInt16
export var SSL_DH_anon_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var SSL_DH_anon_WITH_DES_CBC_SHA: Swift.UInt16
export var SSL_DH_anon_WITH_RC4_128_MD5: Swift.UInt16
export var SSL_FORTEZZA_DMS_WITH_FORTEZZA_CBC_SHA: Swift.UInt16
export var SSL_FORTEZZA_DMS_WITH_NULL_SHA: Swift.UInt16
export var SSL_NO_SUCH_CIPHERSUITE: Swift.UInt16
export var SSL_NULL_WITH_NULL_NULL: Swift.UInt16
export var SSL_RSA_EXPORT_WITH_DES40_CBC_SHA: Swift.UInt16
export var SSL_RSA_EXPORT_WITH_RC2_CBC_40_MD5: Swift.UInt16
export var SSL_RSA_EXPORT_WITH_RC4_40_MD5: Swift.UInt16
export var SSL_RSA_WITH_3DES_EDE_CBC_MD5: Swift.UInt16
export var SSL_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var SSL_RSA_WITH_DES_CBC_MD5: Swift.UInt16
export var SSL_RSA_WITH_DES_CBC_SHA: Swift.UInt16
export var SSL_RSA_WITH_IDEA_CBC_MD5: Swift.UInt16
export var SSL_RSA_WITH_IDEA_CBC_SHA: Swift.UInt16
export var SSL_RSA_WITH_NULL_MD5: Swift.UInt16
export var SSL_RSA_WITH_NULL_SHA: Swift.UInt16
export var SSL_RSA_WITH_RC2_CBC_MD5: Swift.UInt16
export var SSL_RSA_WITH_RC4_128_MD5: Swift.UInt16
export var SSL_RSA_WITH_RC4_128_SHA: Swift.UInt16
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecAccessControlCreateWithFlags(param1: CoreFoundation.CFAllocator, param2: AnyObject, param3: Security.SecAccessControlCreateFlags, param4: Swift.UnsafeMutablePointer): Security.SecAccessControl;
export function SecAccessControlGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecAddSharedWebCredential(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: (param0: (CoreFoundation.CFError))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecCertificateCopyCommonName(param1: Security.SecCertificate, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecCertificateCopyData(param1: Security.SecCertificate): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecCertificateCopyEmailAddresses(param1: Security.SecCertificate, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecCertificateCopyKey(param1: Security.SecCertificate): Security.SecKey;
/**
 * @paramLabel _
 */
export function SecCertificateCopyNormalizedIssuerSequence(param1: Security.SecCertificate): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function SecCertificateCopyNormalizedSubjectSequence(param1: Security.SecCertificate): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function SecCertificateCopyPublicKey(param1: Security.SecCertificate): Security.SecKey;
/**
 * @paramLabel _
 */
export function SecCertificateCopySerialNumber(param1: Security.SecCertificate): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecCertificateCopySerialNumberData(param1: Security.SecCertificate, param2: Swift.UnsafeMutablePointer): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function SecCertificateCopySubjectSummary(param1: Security.SecCertificate): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecCertificateCreateWithData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData): Security.SecCertificate;
export function SecCertificateGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecCopyErrorMessageString(param1: Swift.Int32, param2: Swift.UnsafeMutableRawPointer): CoreFoundation.CFString;
export function SecCreateSharedWebCredentialPassword(): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecIdentityCopyCertificate(param1: Security.SecIdentity, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecIdentityCopyPrivateKey(param1: Security.SecIdentity, param2: Swift.UnsafeMutablePointer): Swift.Int32;
export function SecIdentityGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecItemAdd(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecItemCopyMatching(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecItemDelete(param1: CoreFoundation.CFDictionary): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecItemUpdate(param1: CoreFoundation.CFDictionary, param2: CoreFoundation.CFDictionary): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecKeyCopyAttributes(param1: Security.SecKey): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyCopyExternalRepresentation(param1: Security.SecKey, param2: Swift.UnsafeMutablePointer): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyCopyKeyExchangeResult(param1: Security.SecKey, param2: Security.SecKeyAlgorithm, param3: Security.SecKey, param4: CoreFoundation.CFDictionary, param5: Swift.UnsafeMutablePointer): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function SecKeyCopyPublicKey(param1: Security.SecKey): Security.SecKey;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyCreateDecryptedData(param1: Security.SecKey, param2: Security.SecKeyAlgorithm, param3: CoreFoundation.CFData, param4: Swift.UnsafeMutablePointer): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyCreateEncryptedData(param1: Security.SecKey, param2: Security.SecKeyAlgorithm, param3: CoreFoundation.CFData, param4: Swift.UnsafeMutablePointer): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyCreateRandomKey(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer): Security.SecKey;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyCreateSignature(param1: Security.SecKey, param2: Security.SecKeyAlgorithm, param3: CoreFoundation.CFData, param4: Swift.UnsafeMutablePointer): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyCreateWithData(param1: CoreFoundation.CFData, param2: CoreFoundation.CFDictionary, param3: Swift.UnsafeMutablePointer): Security.SecKey;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyDecrypt(param1: Security.SecKey, param2: Security.SecPadding, param3: Swift.UnsafePointer<Swift.UInt8>, param4: Swift.Int, param5: Swift.UnsafeMutablePointer<Swift.UInt8>, param6: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyEncrypt(param1: Security.SecKey, param2: Security.SecPadding, param3: Swift.UnsafePointer<Swift.UInt8>, param4: Swift.Int, param5: Swift.UnsafeMutablePointer<Swift.UInt8>, param6: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyGeneratePair(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecKeyGetBlockSize(param1: Security.SecKey): Swift.Int;
export function SecKeyGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyIsAlgorithmSupported(param1: Security.SecKey, param2: Security.SecKeyOperationType, param3: Security.SecKeyAlgorithm): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyRawSign(param1: Security.SecKey, param2: Security.SecPadding, param3: Swift.UnsafePointer<Swift.UInt8>, param4: Swift.Int, param5: Swift.UnsafeMutablePointer<Swift.UInt8>, param6: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyRawVerify(param1: Security.SecKey, param2: Security.SecPadding, param3: Swift.UnsafePointer<Swift.UInt8>, param4: Swift.Int, param5: Swift.UnsafePointer<Swift.UInt8>, param6: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecKeyVerifySignature(param1: Security.SecKey, param2: Security.SecKeyAlgorithm, param3: CoreFoundation.CFData, param4: CoreFoundation.CFData, param5: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecPKCS12Import(param1: CoreFoundation.CFData, param2: CoreFoundation.CFDictionary, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecPolicyCopyProperties(param1: Security.SecPolicy): CoreFoundation.CFDictionary;
export function SecPolicyCreateBasicX509(): Security.SecPolicy;
/**
 * @paramLabel _
 */
export function SecPolicyCreateRevocation(param1: Swift.UInt): Security.SecPolicy;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecPolicyCreateSSL(param1: Swift.Bool, param2: CoreFoundation.CFString): Security.SecPolicy;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecPolicyCreateWithProperties(param1: AnyObject, param2: CoreFoundation.CFDictionary): Security.SecPolicy;
export function SecPolicyGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecRandomCopyBytes(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecRequestSharedWebCredential(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: (param0: [CoreFoundation.CFArray, CoreFoundation.CFError])=> void): void;
/**
 * @paramLabel _
 */
export function SecTrustCopyCertificateChain(param1: Security.SecTrust): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustCopyCustomAnchorCertificates(param1: Security.SecTrust, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecTrustCopyExceptions(param1: Security.SecTrust): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function SecTrustCopyKey(param1: Security.SecTrust): Security.SecKey;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustCopyPolicies(param1: Security.SecTrust, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function SecTrustCopyProperties(param1: Security.SecTrust): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function SecTrustCopyPublicKey(param1: Security.SecTrust): Security.SecKey;
/**
 * @paramLabel _
 */
export function SecTrustCopyResult(param1: Security.SecTrust): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustCreateWithCertificates(param1: AnyObject, param2: AnyObject, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustEvaluate(param1: Security.SecTrust, param2: Swift.UnsafeMutablePointer<Security.SecTrustResultType>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustEvaluateAsync(param1: Security.SecTrust, param2: Dispatch.DispatchQueue, param3: (param0: [Security.SecTrust, Security.SecTrustResultType])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustEvaluateAsyncWithError(param1: Security.SecTrust, param2: Dispatch.DispatchQueue, param3: (param0: [Security.SecTrust, Swift.Bool, CoreFoundation.CFError])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustEvaluateWithError(param1: Security.SecTrust, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustGetCertificateAtIndex(param1: Security.SecTrust, param2: Swift.Int): Security.SecCertificate;
/**
 * @paramLabel _
 */
export function SecTrustGetCertificateCount(param1: Security.SecTrust): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustGetNetworkFetchAllowed(param1: Security.SecTrust, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustGetTrustResult(param1: Security.SecTrust, param2: Swift.UnsafeMutablePointer<Security.SecTrustResultType>): Swift.Int32;
export function SecTrustGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function SecTrustGetVerifyTime(param1: Security.SecTrust): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetAnchorCertificates(param1: Security.SecTrust, param2: CoreFoundation.CFArray): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetAnchorCertificatesOnly(param1: Security.SecTrust, param2: Swift.Bool): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetExceptions(param1: Security.SecTrust, param2: CoreFoundation.CFData): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetNetworkFetchAllowed(param1: Security.SecTrust, param2: Swift.Bool): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetOCSPResponse(param1: Security.SecTrust, param2: AnyObject): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetPolicies(param1: Security.SecTrust, param2: AnyObject): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetSignedCertificateTimestamps(param1: Security.SecTrust, param2: CoreFoundation.CFArray): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SecTrustSetVerifyDate(param1: Security.SecTrust, param2: CoreFoundation.CFDate): Swift.Int32;
export var TLS_AES_128_CCM_8_SHA256: Swift.UInt16
export var TLS_AES_128_CCM_SHA256: Swift.UInt16
export var TLS_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_CHACHA20_POLY1305_SHA256: Swift.UInt16
export var TLS_DHE_DSS_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_DHE_DSS_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_DHE_DSS_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_DHE_DSS_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_DHE_DSS_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_DHE_DSS_WITH_AES_256_CBC_SHA256: Swift.UInt16
export var TLS_DHE_DSS_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_DHE_PSK_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_DHE_PSK_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_DHE_PSK_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_DHE_PSK_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_DHE_PSK_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_DHE_PSK_WITH_AES_256_CBC_SHA384: Swift.UInt16
export var TLS_DHE_PSK_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_DHE_PSK_WITH_NULL_SHA: Swift.UInt16
export var TLS_DHE_PSK_WITH_NULL_SHA256: Swift.UInt16
export var TLS_DHE_PSK_WITH_NULL_SHA384: Swift.UInt16
export var TLS_DHE_PSK_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_DHE_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_DHE_RSA_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_DHE_RSA_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_DHE_RSA_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_DHE_RSA_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_DHE_RSA_WITH_AES_256_CBC_SHA256: Swift.UInt16
export var TLS_DHE_RSA_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_DH_DSS_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_DH_DSS_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_DH_DSS_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_DH_DSS_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_DH_DSS_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_DH_DSS_WITH_AES_256_CBC_SHA256: Swift.UInt16
export var TLS_DH_DSS_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_DH_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_DH_RSA_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_DH_RSA_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_DH_RSA_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_DH_RSA_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_DH_RSA_WITH_AES_256_CBC_SHA256: Swift.UInt16
export var TLS_DH_RSA_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_DH_anon_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_DH_anon_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_DH_anon_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_DH_anon_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_DH_anon_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_DH_anon_WITH_AES_256_CBC_SHA256: Swift.UInt16
export var TLS_DH_anon_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_DH_anon_WITH_RC4_128_MD5: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_NULL_SHA: Swift.UInt16
export var TLS_ECDHE_ECDSA_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_ECDHE_PSK_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_PSK_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_NULL_SHA: Swift.UInt16
export var TLS_ECDHE_RSA_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_NULL_SHA: Swift.UInt16
export var TLS_ECDH_ECDSA_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_ECDH_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_ECDH_RSA_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_ECDH_RSA_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384: Swift.UInt16
export var TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_ECDH_RSA_WITH_NULL_SHA: Swift.UInt16
export var TLS_ECDH_RSA_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_ECDH_anon_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_ECDH_anon_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_ECDH_anon_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_ECDH_anon_WITH_NULL_SHA: Swift.UInt16
export var TLS_ECDH_anon_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_EMPTY_RENEGOTIATION_INFO_SCSV: Swift.UInt16
export var TLS_NULL_WITH_NULL_NULL: Swift.UInt16
export var TLS_PSK_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_PSK_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_PSK_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_PSK_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_PSK_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_PSK_WITH_AES_256_CBC_SHA384: Swift.UInt16
export var TLS_PSK_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_PSK_WITH_CHACHA20_POLY1305_SHA256: Swift.UInt16
export var TLS_PSK_WITH_NULL_SHA: Swift.UInt16
export var TLS_PSK_WITH_NULL_SHA256: Swift.UInt16
export var TLS_PSK_WITH_NULL_SHA384: Swift.UInt16
export var TLS_PSK_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_RSA_PSK_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_RSA_PSK_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_RSA_PSK_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_RSA_PSK_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_RSA_PSK_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_RSA_PSK_WITH_AES_256_CBC_SHA384: Swift.UInt16
export var TLS_RSA_PSK_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_RSA_PSK_WITH_NULL_SHA: Swift.UInt16
export var TLS_RSA_PSK_WITH_NULL_SHA256: Swift.UInt16
export var TLS_RSA_PSK_WITH_NULL_SHA384: Swift.UInt16
export var TLS_RSA_PSK_WITH_RC4_128_SHA: Swift.UInt16
export var TLS_RSA_WITH_3DES_EDE_CBC_SHA: Swift.UInt16
export var TLS_RSA_WITH_AES_128_CBC_SHA: Swift.UInt16
export var TLS_RSA_WITH_AES_128_CBC_SHA256: Swift.UInt16
export var TLS_RSA_WITH_AES_128_GCM_SHA256: Swift.UInt16
export var TLS_RSA_WITH_AES_256_CBC_SHA: Swift.UInt16
export var TLS_RSA_WITH_AES_256_CBC_SHA256: Swift.UInt16
export var TLS_RSA_WITH_AES_256_GCM_SHA384: Swift.UInt16
export var TLS_RSA_WITH_NULL_MD5: Swift.UInt16
export var TLS_RSA_WITH_NULL_SHA: Swift.UInt16
export var TLS_RSA_WITH_NULL_SHA256: Swift.UInt16
export var TLS_RSA_WITH_RC4_128_MD5: Swift.UInt16
export var TLS_RSA_WITH_RC4_128_SHA: Swift.UInt16
export var errSSLATSCertificateHashAlgorithmViolation: Swift.Int32
export var errSSLATSCertificateTrustViolation: Swift.Int32
export var errSSLATSCiphersuiteViolation: Swift.Int32
export var errSSLATSLeafCertificateHashAlgorithmViolation: Swift.Int32
export var errSSLATSMinimumKeySizeViolation: Swift.Int32
export var errSSLATSMinimumVersionViolation: Swift.Int32
export var errSSLATSViolation: Swift.Int32
export var errSSLBadCert: Swift.Int32
export var errSSLBadCertificateStatusResponse: Swift.Int32
export var errSSLBadCipherSuite: Swift.Int32
export var errSSLBadConfiguration: Swift.Int32
export var errSSLBadRecordMac: Swift.Int32
export var errSSLBufferOverflow: Swift.Int32
export var errSSLCertExpired: Swift.Int32
export var errSSLCertNotYetValid: Swift.Int32
export var errSSLCertificateRequired: Swift.Int32
export var errSSLClientCertRequested: Swift.Int32
export var errSSLClientHelloReceived: Swift.Int32
export var errSSLClosedAbort: Swift.Int32
export var errSSLClosedGraceful: Swift.Int32
export var errSSLClosedNoNotify: Swift.Int32
export var errSSLConfigurationFailed: Swift.Int32
export var errSSLConnectionRefused: Swift.Int32
export var errSSLCrypto: Swift.Int32
export var errSSLDecodeError: Swift.Int32
export var errSSLDecompressFail: Swift.Int32
export var errSSLDecryptionFail: Swift.Int32
export var errSSLEarlyDataRejected: Swift.Int32
export var errSSLFatalAlert: Swift.Int32
export var errSSLHandshakeFail: Swift.Int32
export var errSSLHostNameMismatch: Swift.Int32
export var errSSLIllegalParam: Swift.Int32
export var errSSLInappropriateFallback: Swift.Int32
export var errSSLInternal: Swift.Int32
export var errSSLMissingExtension: Swift.Int32
export var errSSLModuleAttach: Swift.Int32
export var errSSLNegotiation: Swift.Int32
export var errSSLNetworkTimeout: Swift.Int32
export var errSSLNoRootCert: Swift.Int32
export var errSSLPeerAccessDenied: Swift.Int32
export var errSSLPeerAuthCompleted: Swift.Int32
export var errSSLPeerBadCert: Swift.Int32
export var errSSLPeerBadRecordMac: Swift.Int32
export var errSSLPeerCertExpired: Swift.Int32
export var errSSLPeerCertRevoked: Swift.Int32
export var errSSLPeerCertUnknown: Swift.Int32
export var errSSLPeerDecodeError: Swift.Int32
export var errSSLPeerDecompressFail: Swift.Int32
export var errSSLPeerDecryptError: Swift.Int32
export var errSSLPeerDecryptionFail: Swift.Int32
export var errSSLPeerExportRestriction: Swift.Int32
export var errSSLPeerHandshakeFail: Swift.Int32
export var errSSLPeerInsufficientSecurity: Swift.Int32
export var errSSLPeerInternalError: Swift.Int32
export var errSSLPeerNoRenegotiation: Swift.Int32
export var errSSLPeerProtocolVersion: Swift.Int32
export var errSSLPeerRecordOverflow: Swift.Int32
export var errSSLPeerUnexpectedMsg: Swift.Int32
export var errSSLPeerUnknownCA: Swift.Int32
export var errSSLPeerUnsupportedCert: Swift.Int32
export var errSSLPeerUserCancelled: Swift.Int32
export var errSSLProtocol: Swift.Int32
export var errSSLRecordOverflow: Swift.Int32
export var errSSLSessionNotFound: Swift.Int32
export var errSSLTransportReset: Swift.Int32
export var errSSLUnexpectedMessage: Swift.Int32
export var errSSLUnexpectedRecord: Swift.Int32
export var errSSLUnknownPSKIdentity: Swift.Int32
export var errSSLUnknownRootCert: Swift.Int32
export var errSSLUnrecognizedName: Swift.Int32
export var errSSLUnsupportedExtension: Swift.Int32
export var errSSLWeakPeerEphemeralDHKey: Swift.Int32
export var errSSLWouldBlock: Swift.Int32
export var errSSLXCertChainInvalid: Swift.Int32
export var errSecACLAddFailed: Swift.Int32
export var errSecACLChangeFailed: Swift.Int32
export var errSecACLDeleteFailed: Swift.Int32
export var errSecACLNotSimple: Swift.Int32
export var errSecACLReplaceFailed: Swift.Int32
export var errSecAddinLoadFailed: Swift.Int32
export var errSecAddinUnloadFailed: Swift.Int32
export var errSecAlgorithmMismatch: Swift.Int32
export var errSecAllocate: Swift.Int32
export var errSecAlreadyLoggedIn: Swift.Int32
export var errSecAppleAddAppACLSubject: Swift.Int32
export var errSecAppleInvalidKeyEndDate: Swift.Int32
export var errSecAppleInvalidKeyStartDate: Swift.Int32
export var errSecApplePublicKeyIncomplete: Swift.Int32
export var errSecAppleSSLv2Rollback: Swift.Int32
export var errSecAppleSignatureMismatch: Swift.Int32
export var errSecAttachHandleBusy: Swift.Int32
export var errSecAttributeNotInContext: Swift.Int32
export var errSecAuthFailed: Swift.Int32
export var errSecBadReq: Swift.Int32
export var errSecBlockSizeMismatch: Swift.Int32
export var errSecBufferTooSmall: Swift.Int32
export var errSecCRLAlreadySigned: Swift.Int32
export var errSecCRLBadURI: Swift.Int32
export var errSecCRLExpired: Swift.Int32
export var errSecCRLNotFound: Swift.Int32
export var errSecCRLNotTrusted: Swift.Int32
export var errSecCRLNotValidYet: Swift.Int32
export var errSecCRLPolicyFailed: Swift.Int32
export var errSecCRLServerDown: Swift.Int32
export var errSecCallbackFailed: Swift.Int32
export var errSecCertificateCannotOperate: Swift.Int32
export var errSecCertificateDuplicateExtension: Swift.Int32
export var errSecCertificateExpired: Swift.Int32
export var errSecCertificateIsCA: Swift.Int32
export var errSecCertificateNameNotAllowed: Swift.Int32
export var errSecCertificateNotValidYet: Swift.Int32
export var errSecCertificatePolicyNotAllowed: Swift.Int32
export var errSecCertificateRevoked: Swift.Int32
export var errSecCertificateSuspended: Swift.Int32
export var errSecCertificateValidityPeriodTooLong: Swift.Int32
export var errSecCodeSigningBadCertChainLength: Swift.Int32
export var errSecCodeSigningBadPathLengthConstraint: Swift.Int32
export var errSecCodeSigningDevelopment: Swift.Int32
export var errSecCodeSigningNoBasicConstraints: Swift.Int32
export var errSecCodeSigningNoExtendedKeyUsage: Swift.Int32
export var errSecConversionError: Swift.Int32
export var errSecCoreFoundationUnknown: Swift.Int32
export var errSecCreateChainFailed: Swift.Int32
export var errSecDataNotAvailable: Swift.Int32
export var errSecDataNotModifiable: Swift.Int32
export var errSecDataTooLarge: Swift.Int32
export var errSecDatabaseLocked: Swift.Int32
export var errSecDatastoreIsOpen: Swift.Int32
export var errSecDecode: Swift.Int32
export var errSecDeviceError: Swift.Int32
export var errSecDeviceFailed: Swift.Int32
export var errSecDeviceReset: Swift.Int32
export var errSecDeviceVerifyFailed: Swift.Int32
export var errSecDiskFull: Swift.Int32
export var errSecDskFull: Swift.Int32
export var errSecDuplicateCallback: Swift.Int32
export var errSecDuplicateItem: Swift.Int32
export var errSecDuplicateKeychain: Swift.Int32
export var errSecEMMLoadFailed: Swift.Int32
export var errSecEMMUnloadFailed: Swift.Int32
export var errSecEndOfData: Swift.Int32
export var errSecEventNotificationCallbackNotFound: Swift.Int32
export var errSecExtendedKeyUsageNotCritical: Swift.Int32
export var errSecFieldSpecifiedMultiple: Swift.Int32
export var errSecFileTooBig: Swift.Int32
export var errSecFunctionFailed: Swift.Int32
export var errSecFunctionIntegrityFail: Swift.Int32
export var errSecHostNameMismatch: Swift.Int32
export var errSecIDPFailure: Swift.Int32
export var errSecIO: Swift.Int32
export var errSecInDarkWake: Swift.Int32
export var errSecIncompatibleDatabaseBlob: Swift.Int32
export var errSecIncompatibleFieldFormat: Swift.Int32
export var errSecIncompatibleKeyBlob: Swift.Int32
export var errSecIncompatibleVersion: Swift.Int32
export var errSecIncompleteCertRevocationCheck: Swift.Int32
export var errSecInputLengthError: Swift.Int32
export var errSecInsufficientClientID: Swift.Int32
export var errSecInsufficientCredentials: Swift.Int32
export var errSecInteractionNotAllowed: Swift.Int32
export var errSecInteractionRequired: Swift.Int32
export var errSecInternalComponent: Swift.Int32
export var errSecInternalError: Swift.Int32
export var errSecInvaldCRLAuthority: Swift.Int32
export var errSecInvalidACL: Swift.Int32
export var errSecInvalidAccessCredentials: Swift.Int32
export var errSecInvalidAccessRequest: Swift.Int32
export var errSecInvalidAction: Swift.Int32
export var errSecInvalidAddinFunctionTable: Swift.Int32
export var errSecInvalidAlgorithm: Swift.Int32
export var errSecInvalidAlgorithmParms: Swift.Int32
export var errSecInvalidAttributeAccessCredentials: Swift.Int32
export var errSecInvalidAttributeBase: Swift.Int32
export var errSecInvalidAttributeBlockSize: Swift.Int32
export var errSecInvalidAttributeDLDBHandle: Swift.Int32
export var errSecInvalidAttributeEffectiveBits: Swift.Int32
export var errSecInvalidAttributeEndDate: Swift.Int32
export var errSecInvalidAttributeInitVector: Swift.Int32
export var errSecInvalidAttributeIterationCount: Swift.Int32
export var errSecInvalidAttributeKey: Swift.Int32
export var errSecInvalidAttributeKeyLength: Swift.Int32
export var errSecInvalidAttributeKeyType: Swift.Int32
export var errSecInvalidAttributeLabel: Swift.Int32
export var errSecInvalidAttributeMode: Swift.Int32
export var errSecInvalidAttributeOutputSize: Swift.Int32
export var errSecInvalidAttributePadding: Swift.Int32
export var errSecInvalidAttributePassphrase: Swift.Int32
export var errSecInvalidAttributePrime: Swift.Int32
export var errSecInvalidAttributePrivateKeyFormat: Swift.Int32
export var errSecInvalidAttributePublicKeyFormat: Swift.Int32
export var errSecInvalidAttributeRandom: Swift.Int32
export var errSecInvalidAttributeRounds: Swift.Int32
export var errSecInvalidAttributeSalt: Swift.Int32
export var errSecInvalidAttributeSeed: Swift.Int32
export var errSecInvalidAttributeStartDate: Swift.Int32
export var errSecInvalidAttributeSubprime: Swift.Int32
export var errSecInvalidAttributeSymmetricKeyFormat: Swift.Int32
export var errSecInvalidAttributeVersion: Swift.Int32
export var errSecInvalidAttributeWrappedKeyFormat: Swift.Int32
export var errSecInvalidAuthority: Swift.Int32
export var errSecInvalidAuthorityKeyID: Swift.Int32
export var errSecInvalidBaseACLs: Swift.Int32
export var errSecInvalidBundleInfo: Swift.Int32
export var errSecInvalidCRL: Swift.Int32
export var errSecInvalidCRLAuthority: Swift.Int32
export var errSecInvalidCRLEncoding: Swift.Int32
export var errSecInvalidCRLGroup: Swift.Int32
export var errSecInvalidCRLIndex: Swift.Int32
export var errSecInvalidCRLType: Swift.Int32
export var errSecInvalidCallback: Swift.Int32
export var errSecInvalidCertAuthority: Swift.Int32
export var errSecInvalidCertificateGroup: Swift.Int32
export var errSecInvalidCertificateRef: Swift.Int32
export var errSecInvalidContext: Swift.Int32
export var errSecInvalidDBList: Swift.Int32
export var errSecInvalidDBLocation: Swift.Int32
export var errSecInvalidData: Swift.Int32
export var errSecInvalidDatabaseBlob: Swift.Int32
export var errSecInvalidDigestAlgorithm: Swift.Int32
export var errSecInvalidEncoding: Swift.Int32
export var errSecInvalidExtendedKeyUsage: Swift.Int32
export var errSecInvalidFormType: Swift.Int32
export var errSecInvalidGUID: Swift.Int32
export var errSecInvalidHandle: Swift.Int32
export var errSecInvalidHandleUsage: Swift.Int32
export var errSecInvalidID: Swift.Int32
export var errSecInvalidIDLinkage: Swift.Int32
export var errSecInvalidIdentifier: Swift.Int32
export var errSecInvalidIndex: Swift.Int32
export var errSecInvalidIndexInfo: Swift.Int32
export var errSecInvalidInputVector: Swift.Int32
export var errSecInvalidItemRef: Swift.Int32
export var errSecInvalidKeyAttributeMask: Swift.Int32
export var errSecInvalidKeyBlob: Swift.Int32
export var errSecInvalidKeyFormat: Swift.Int32
export var errSecInvalidKeyHierarchy: Swift.Int32
export var errSecInvalidKeyLabel: Swift.Int32
export var errSecInvalidKeyRef: Swift.Int32
export var errSecInvalidKeyUsageForPolicy: Swift.Int32
export var errSecInvalidKeyUsageMask: Swift.Int32
export var errSecInvalidKeychain: Swift.Int32
export var errSecInvalidLoginName: Swift.Int32
export var errSecInvalidModifyMode: Swift.Int32
export var errSecInvalidName: Swift.Int32
export var errSecInvalidNetworkAddress: Swift.Int32
export var errSecInvalidNewOwner: Swift.Int32
export var errSecInvalidNumberOfFields: Swift.Int32
export var errSecInvalidOutputVector: Swift.Int32
export var errSecInvalidOwnerEdit: Swift.Int32
export var errSecInvalidPVC: Swift.Int32
export var errSecInvalidParsingModule: Swift.Int32
export var errSecInvalidPassthroughID: Swift.Int32
export var errSecInvalidPasswordRef: Swift.Int32
export var errSecInvalidPointer: Swift.Int32
export var errSecInvalidPolicyIdentifiers: Swift.Int32
export var errSecInvalidPrefsDomain: Swift.Int32
export var errSecInvalidQuery: Swift.Int32
export var errSecInvalidReason: Swift.Int32
export var errSecInvalidRecord: Swift.Int32
export var errSecInvalidRequestInputs: Swift.Int32
export var errSecInvalidRequestor: Swift.Int32
export var errSecInvalidResponseVector: Swift.Int32
export var errSecInvalidRoot: Swift.Int32
export var errSecInvalidSampleValue: Swift.Int32
export var errSecInvalidScope: Swift.Int32
export var errSecInvalidSearchRef: Swift.Int32
export var errSecInvalidServiceMask: Swift.Int32
export var errSecInvalidSignature: Swift.Int32
export var errSecInvalidStopOnPolicy: Swift.Int32
export var errSecInvalidSubServiceID: Swift.Int32
export var errSecInvalidSubjectKeyID: Swift.Int32
export var errSecInvalidSubjectName: Swift.Int32
export var errSecInvalidTimeString: Swift.Int32
export var errSecInvalidTrustSetting: Swift.Int32
export var errSecInvalidTrustSettings: Swift.Int32
export var errSecInvalidTuple: Swift.Int32
export var errSecInvalidTupleCredendtials: Swift.Int32
export var errSecInvalidTupleCredentials: Swift.Int32
export var errSecInvalidTupleGroup: Swift.Int32
export var errSecInvalidValidityPeriod: Swift.Int32
export var errSecInvalidValue: Swift.Int32
export var errSecItemNotFound: Swift.Int32
export var errSecKeyBlobTypeIncorrect: Swift.Int32
export var errSecKeyHeaderInconsistent: Swift.Int32
export var errSecKeyIsSensitive: Swift.Int32
export var errSecKeySizeNotAllowed: Swift.Int32
export var errSecKeyUsageIncorrect: Swift.Int32
export var errSecLibraryReferenceNotFound: Swift.Int32
export var errSecMDSError: Swift.Int32
export var errSecMemoryError: Swift.Int32
export var errSecMissingAlgorithmParms: Swift.Int32
export var errSecMissingAttributeAccessCredentials: Swift.Int32
export var errSecMissingAttributeBase: Swift.Int32
export var errSecMissingAttributeBlockSize: Swift.Int32
export var errSecMissingAttributeDLDBHandle: Swift.Int32
export var errSecMissingAttributeEffectiveBits: Swift.Int32
export var errSecMissingAttributeEndDate: Swift.Int32
export var errSecMissingAttributeInitVector: Swift.Int32
export var errSecMissingAttributeIterationCount: Swift.Int32
export var errSecMissingAttributeKey: Swift.Int32
export var errSecMissingAttributeKeyLength: Swift.Int32
export var errSecMissingAttributeKeyType: Swift.Int32
export var errSecMissingAttributeLabel: Swift.Int32
export var errSecMissingAttributeMode: Swift.Int32
export var errSecMissingAttributeOutputSize: Swift.Int32
export var errSecMissingAttributePadding: Swift.Int32
export var errSecMissingAttributePassphrase: Swift.Int32
export var errSecMissingAttributePrime: Swift.Int32
export var errSecMissingAttributePrivateKeyFormat: Swift.Int32
export var errSecMissingAttributePublicKeyFormat: Swift.Int32
export var errSecMissingAttributeRandom: Swift.Int32
export var errSecMissingAttributeRounds: Swift.Int32
export var errSecMissingAttributeSalt: Swift.Int32
export var errSecMissingAttributeSeed: Swift.Int32
export var errSecMissingAttributeStartDate: Swift.Int32
export var errSecMissingAttributeSubprime: Swift.Int32
export var errSecMissingAttributeSymmetricKeyFormat: Swift.Int32
export var errSecMissingAttributeVersion: Swift.Int32
export var errSecMissingAttributeWrappedKeyFormat: Swift.Int32
export var errSecMissingEntitlement: Swift.Int32
export var errSecMissingRequiredExtension: Swift.Int32
export var errSecMissingValue: Swift.Int32
export var errSecMobileMeCSRVerifyFailure: Swift.Int32
export var errSecMobileMeFailedConsistencyCheck: Swift.Int32
export var errSecMobileMeNoRequestPending: Swift.Int32
export var errSecMobileMeRequestAlreadyPending: Swift.Int32
export var errSecMobileMeRequestQueued: Swift.Int32
export var errSecMobileMeRequestRedirected: Swift.Int32
export var errSecMobileMeServerAlreadyExists: Swift.Int32
export var errSecMobileMeServerError: Swift.Int32
export var errSecMobileMeServerNotAvailable: Swift.Int32
export var errSecMobileMeServerServiceErr: Swift.Int32
export var errSecModuleManagerInitializeFailed: Swift.Int32
export var errSecModuleManagerNotFound: Swift.Int32
export var errSecModuleManifestVerifyFailed: Swift.Int32
export var errSecModuleNotLoaded: Swift.Int32
export var errSecMultiplePrivKeys: Swift.Int32
export var errSecMultipleValuesUnsupported: Swift.Int32
export var errSecNetworkFailure: Swift.Int32
export var errSecNoAccessForItem: Swift.Int32
export var errSecNoBasicConstraints: Swift.Int32
export var errSecNoBasicConstraintsCA: Swift.Int32
export var errSecNoCertificateModule: Swift.Int32
export var errSecNoDefaultAuthority: Swift.Int32
export var errSecNoDefaultKeychain: Swift.Int32
export var errSecNoFieldValues: Swift.Int32
export var errSecNoPolicyModule: Swift.Int32
export var errSecNoStorageModule: Swift.Int32
export var errSecNoSuchAttr: Swift.Int32
export var errSecNoSuchClass: Swift.Int32
export var errSecNoSuchKeychain: Swift.Int32
export var errSecNoTrustSettings: Swift.Int32
export var errSecNotAvailable: Swift.Int32
export var errSecNotInitialized: Swift.Int32
export var errSecNotLoggedIn: Swift.Int32
export var errSecNotSigner: Swift.Int32
export var errSecNotTrusted: Swift.Int32
export var errSecOCSPBadRequest: Swift.Int32
export var errSecOCSPBadResponse: Swift.Int32
export var errSecOCSPNoSigner: Swift.Int32
export var errSecOCSPNotTrustedToAnchor: Swift.Int32
export var errSecOCSPResponderInternalError: Swift.Int32
export var errSecOCSPResponderMalformedReq: Swift.Int32
export var errSecOCSPResponderSignatureRequired: Swift.Int32
export var errSecOCSPResponderTryLater: Swift.Int32
export var errSecOCSPResponderUnauthorized: Swift.Int32
export var errSecOCSPResponseNonceMismatch: Swift.Int32
export var errSecOCSPSignatureError: Swift.Int32
export var errSecOCSPStatusUnrecognized: Swift.Int32
export var errSecOCSPUnavailable: Swift.Int32
export var errSecOpWr: Swift.Int32
export var errSecOutputLengthError: Swift.Int32
export var errSecPVCAlreadyConfigured: Swift.Int32
export var errSecPVCReferentNotFound: Swift.Int32
export var errSecParam: Swift.Int32
export var errSecPassphraseRequired: Swift.Int32
export var errSecPathLengthConstraintExceeded: Swift.Int32
export var errSecPkcs12VerifyFailure: Swift.Int32
export var errSecPolicyNotFound: Swift.Int32
export var errSecPrivilegeNotGranted: Swift.Int32
export var errSecPrivilegeNotSupported: Swift.Int32
export var errSecPublicKeyInconsistent: Swift.Int32
export var errSecQuerySizeUnknown: Swift.Int32
export var errSecQuotaExceeded: Swift.Int32
export var errSecReadOnly: Swift.Int32
export var errSecReadOnlyAttr: Swift.Int32
export var errSecRecordModified: Swift.Int32
export var errSecRejectedForm: Swift.Int32
export var errSecRequestDescriptor: Swift.Int32
export var errSecRequestLost: Swift.Int32
export var errSecRequestRejected: Swift.Int32
export var errSecResourceSignBadCertChainLength: Swift.Int32
export var errSecResourceSignBadExtKeyUsage: Swift.Int32
export var errSecRestrictedAPI: Swift.Int32
export var errSecSMIMEBadExtendedKeyUsage: Swift.Int32
export var errSecSMIMEBadKeyUsage: Swift.Int32
export var errSecSMIMEEmailAddressesNotFound: Swift.Int32
export var errSecSMIMEKeyUsageNotCritical: Swift.Int32
export var errSecSMIMENoEmailAddress: Swift.Int32
export var errSecSMIMESubjAltNameNotCritical: Swift.Int32
export var errSecSSLBadExtendedKeyUsage: Swift.Int32
export var errSecSelfCheckFailed: Swift.Int32
export var errSecServiceNotAvailable: Swift.Int32
export var errSecSigningTimeMissing: Swift.Int32
export var errSecStagedOperationInProgress: Swift.Int32
export var errSecStagedOperationNotStarted: Swift.Int32
export var errSecSuccess: Swift.Int32
export var errSecTagNotFound: Swift.Int32
export var errSecTimestampAddInfoNotAvailable: Swift.Int32
export var errSecTimestampBadAlg: Swift.Int32
export var errSecTimestampBadDataFormat: Swift.Int32
export var errSecTimestampBadRequest: Swift.Int32
export var errSecTimestampInvalid: Swift.Int32
export var errSecTimestampMissing: Swift.Int32
export var errSecTimestampNotTrusted: Swift.Int32
export var errSecTimestampRejection: Swift.Int32
export var errSecTimestampRevocationNotification: Swift.Int32
export var errSecTimestampRevocationWarning: Swift.Int32
export var errSecTimestampServiceNotAvailable: Swift.Int32
export var errSecTimestampSystemFailure: Swift.Int32
export var errSecTimestampTimeNotAvailable: Swift.Int32
export var errSecTimestampUnacceptedExtension: Swift.Int32
export var errSecTimestampUnacceptedPolicy: Swift.Int32
export var errSecTimestampWaiting: Swift.Int32
export var errSecTrustNotAvailable: Swift.Int32
export var errSecTrustSettingDeny: Swift.Int32
export var errSecUnimplemented: Swift.Int32
export var errSecUnknownCRLExtension: Swift.Int32
export var errSecUnknownCertExtension: Swift.Int32
export var errSecUnknownCriticalExtensionFlag: Swift.Int32
export var errSecUnknownFormat: Swift.Int32
export var errSecUnknownQualifiedCertStatement: Swift.Int32
export var errSecUnknownTag: Swift.Int32
export var errSecUnsupportedAddressType: Swift.Int32
export var errSecUnsupportedFieldFormat: Swift.Int32
export var errSecUnsupportedFormat: Swift.Int32
export var errSecUnsupportedIndexInfo: Swift.Int32
export var errSecUnsupportedKeyAttributeMask: Swift.Int32
export var errSecUnsupportedKeyFormat: Swift.Int32
export var errSecUnsupportedKeyLabel: Swift.Int32
export var errSecUnsupportedKeySize: Swift.Int32
export var errSecUnsupportedKeyUsageMask: Swift.Int32
export var errSecUnsupportedLocality: Swift.Int32
export var errSecUnsupportedNumAttributes: Swift.Int32
export var errSecUnsupportedNumIndexes: Swift.Int32
export var errSecUnsupportedNumRecordTypes: Swift.Int32
export var errSecUnsupportedNumSelectionPreds: Swift.Int32
export var errSecUnsupportedOperator: Swift.Int32
export var errSecUnsupportedQueryLimits: Swift.Int32
export var errSecUnsupportedService: Swift.Int32
export var errSecUnsupportedVectorOfBuffers: Swift.Int32
export var errSecUserCanceled: Swift.Int32
export var errSecVerificationFailure: Swift.Int32
export var errSecVerifyActionFailed: Swift.Int32
export var errSecVerifyFailed: Swift.Int32
export var errSecWrPerm: Swift.Int32
export var errSecWrongSecVersion: Swift.Int32
export var kSecAttrAccessControl: CoreFoundation.CFString
export var kSecAttrAccessGroup: CoreFoundation.CFString
export var kSecAttrAccessGroupToken: CoreFoundation.CFString
export var kSecAttrAccessible: CoreFoundation.CFString
export var kSecAttrAccessibleAfterFirstUnlock: CoreFoundation.CFString
export var kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly: CoreFoundation.CFString
export var kSecAttrAccessibleAlways: CoreFoundation.CFString
export var kSecAttrAccessibleAlwaysThisDeviceOnly: CoreFoundation.CFString
export var kSecAttrAccessibleWhenPasscodeSetThisDeviceOnly: CoreFoundation.CFString
export var kSecAttrAccessibleWhenUnlocked: CoreFoundation.CFString
export var kSecAttrAccessibleWhenUnlockedThisDeviceOnly: CoreFoundation.CFString
export var kSecAttrAccount: CoreFoundation.CFString
export var kSecAttrApplicationLabel: CoreFoundation.CFString
export var kSecAttrApplicationTag: CoreFoundation.CFString
export var kSecAttrAuthenticationType: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeDPA: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeDefault: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeHTMLForm: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeHTTPBasic: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeHTTPDigest: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeMSN: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeNTLM: CoreFoundation.CFString
export var kSecAttrAuthenticationTypeRPA: CoreFoundation.CFString
export var kSecAttrCanDecrypt: CoreFoundation.CFString
export var kSecAttrCanDerive: CoreFoundation.CFString
export var kSecAttrCanEncrypt: CoreFoundation.CFString
export var kSecAttrCanSign: CoreFoundation.CFString
export var kSecAttrCanUnwrap: CoreFoundation.CFString
export var kSecAttrCanVerify: CoreFoundation.CFString
export var kSecAttrCanWrap: CoreFoundation.CFString
export var kSecAttrCertificateEncoding: CoreFoundation.CFString
export var kSecAttrCertificateType: CoreFoundation.CFString
export var kSecAttrComment: CoreFoundation.CFString
export var kSecAttrCreationDate: CoreFoundation.CFString
export var kSecAttrCreator: CoreFoundation.CFString
export var kSecAttrDescription: CoreFoundation.CFString
export var kSecAttrEffectiveKeySize: CoreFoundation.CFString
export var kSecAttrGeneric: CoreFoundation.CFString
export var kSecAttrIsExtractable: CoreFoundation.CFString
export var kSecAttrIsInvisible: CoreFoundation.CFString
export var kSecAttrIsNegative: CoreFoundation.CFString
export var kSecAttrIsPermanent: CoreFoundation.CFString
export var kSecAttrIsSensitive: CoreFoundation.CFString
export var kSecAttrIssuer: CoreFoundation.CFString
export var kSecAttrKeyClass: CoreFoundation.CFString
export var kSecAttrKeyClassPrivate: CoreFoundation.CFString
export var kSecAttrKeyClassPublic: CoreFoundation.CFString
export var kSecAttrKeyClassSymmetric: CoreFoundation.CFString
export var kSecAttrKeySizeInBits: CoreFoundation.CFString
export var kSecAttrKeyType: CoreFoundation.CFString
export var kSecAttrKeyTypeEC: CoreFoundation.CFString
export var kSecAttrKeyTypeECSECPrimeRandom: CoreFoundation.CFString
export var kSecAttrKeyTypeRSA: CoreFoundation.CFString
export var kSecAttrLabel: CoreFoundation.CFString
export var kSecAttrModificationDate: CoreFoundation.CFString
export var kSecAttrPath: CoreFoundation.CFString
export var kSecAttrPersistantReference: CoreFoundation.CFString
export var kSecAttrPersistentReference: CoreFoundation.CFString
export var kSecAttrPort: CoreFoundation.CFString
export var kSecAttrProtocol: CoreFoundation.CFString
export var kSecAttrProtocolAFP: CoreFoundation.CFString
export var kSecAttrProtocolAppleTalk: CoreFoundation.CFString
export var kSecAttrProtocolDAAP: CoreFoundation.CFString
export var kSecAttrProtocolEPPC: CoreFoundation.CFString
export var kSecAttrProtocolFTP: CoreFoundation.CFString
export var kSecAttrProtocolFTPAccount: CoreFoundation.CFString
export var kSecAttrProtocolFTPProxy: CoreFoundation.CFString
export var kSecAttrProtocolFTPS: CoreFoundation.CFString
export var kSecAttrProtocolHTTP: CoreFoundation.CFString
export var kSecAttrProtocolHTTPProxy: CoreFoundation.CFString
export var kSecAttrProtocolHTTPS: CoreFoundation.CFString
export var kSecAttrProtocolHTTPSProxy: CoreFoundation.CFString
export var kSecAttrProtocolIMAP: CoreFoundation.CFString
export var kSecAttrProtocolIMAPS: CoreFoundation.CFString
export var kSecAttrProtocolIPP: CoreFoundation.CFString
export var kSecAttrProtocolIRC: CoreFoundation.CFString
export var kSecAttrProtocolIRCS: CoreFoundation.CFString
export var kSecAttrProtocolLDAP: CoreFoundation.CFString
export var kSecAttrProtocolLDAPS: CoreFoundation.CFString
export var kSecAttrProtocolNNTP: CoreFoundation.CFString
export var kSecAttrProtocolNNTPS: CoreFoundation.CFString
export var kSecAttrProtocolPOP3: CoreFoundation.CFString
export var kSecAttrProtocolPOP3S: CoreFoundation.CFString
export var kSecAttrProtocolRTSP: CoreFoundation.CFString
export var kSecAttrProtocolRTSPProxy: CoreFoundation.CFString
export var kSecAttrProtocolSMB: CoreFoundation.CFString
export var kSecAttrProtocolSMTP: CoreFoundation.CFString
export var kSecAttrProtocolSOCKS: CoreFoundation.CFString
export var kSecAttrProtocolSSH: CoreFoundation.CFString
export var kSecAttrProtocolTelnet: CoreFoundation.CFString
export var kSecAttrProtocolTelnetS: CoreFoundation.CFString
export var kSecAttrPublicKeyHash: CoreFoundation.CFString
export var kSecAttrSecurityDomain: CoreFoundation.CFString
export var kSecAttrSerialNumber: CoreFoundation.CFString
export var kSecAttrServer: CoreFoundation.CFString
export var kSecAttrService: CoreFoundation.CFString
export var kSecAttrSubject: CoreFoundation.CFString
export var kSecAttrSubjectKeyID: CoreFoundation.CFString
export var kSecAttrSyncViewHint: CoreFoundation.CFString
export var kSecAttrSynchronizable: CoreFoundation.CFString
export var kSecAttrSynchronizableAny: CoreFoundation.CFString
export var kSecAttrTokenID: CoreFoundation.CFString
export var kSecAttrTokenIDSecureEnclave: CoreFoundation.CFString
export var kSecAttrType: CoreFoundation.CFString
export var kSecClass: CoreFoundation.CFString
export var kSecClassCertificate: CoreFoundation.CFString
export var kSecClassGenericPassword: CoreFoundation.CFString
export var kSecClassIdentity: CoreFoundation.CFString
export var kSecClassInternetPassword: CoreFoundation.CFString
export var kSecClassKey: CoreFoundation.CFString
export var kSecImportExportPassphrase: CoreFoundation.CFString
export var kSecImportItemCertChain: CoreFoundation.CFString
export var kSecImportItemIdentity: CoreFoundation.CFString
export var kSecImportItemKeyID: CoreFoundation.CFString
export var kSecImportItemLabel: CoreFoundation.CFString
export var kSecImportItemTrust: CoreFoundation.CFString
export var kSecMatchCaseInsensitive: CoreFoundation.CFString
export var kSecMatchEmailAddressIfPresent: CoreFoundation.CFString
export var kSecMatchIssuers: CoreFoundation.CFString
export var kSecMatchItemList: CoreFoundation.CFString
export var kSecMatchLimit: CoreFoundation.CFString
export var kSecMatchLimitAll: CoreFoundation.CFString
export var kSecMatchLimitOne: CoreFoundation.CFString
export var kSecMatchPolicy: CoreFoundation.CFString
export var kSecMatchSearchList: CoreFoundation.CFString
export var kSecMatchSubjectContains: CoreFoundation.CFString
export var kSecMatchTrustedOnly: CoreFoundation.CFString
export var kSecMatchValidOnDate: CoreFoundation.CFString
export var kSecPolicyAppleCodeSigning: CoreFoundation.CFString
export var kSecPolicyAppleEAP: CoreFoundation.CFString
export var kSecPolicyAppleIDValidation: CoreFoundation.CFString
export var kSecPolicyAppleIPsec: CoreFoundation.CFString
export var kSecPolicyApplePassbookSigning: CoreFoundation.CFString
export var kSecPolicyApplePayIssuerEncryption: CoreFoundation.CFString
export var kSecPolicyAppleRevocation: CoreFoundation.CFString
export var kSecPolicyAppleSMIME: CoreFoundation.CFString
export var kSecPolicyAppleSSL: CoreFoundation.CFString
export var kSecPolicyAppleTimeStamping: CoreFoundation.CFString
export var kSecPolicyAppleX509Basic: CoreFoundation.CFString
export var kSecPolicyClient: CoreFoundation.CFString
export var kSecPolicyMacAppStoreReceipt: CoreFoundation.CFString
export var kSecPolicyName: CoreFoundation.CFString
export var kSecPolicyOid: CoreFoundation.CFString
export var kSecPolicyRevocationFlags: CoreFoundation.CFString
export var kSecPolicyTeamIdentifier: CoreFoundation.CFString
export var kSecPrivateKeyAttrs: CoreFoundation.CFString
export var kSecPropertyTypeError: CoreFoundation.CFString
export var kSecPropertyTypeTitle: CoreFoundation.CFString
export var kSecPublicKeyAttrs: CoreFoundation.CFString
export var kSecRandomDefault: Swift.OpaquePointer
export var kSecReturnAttributes: CoreFoundation.CFString
export var kSecReturnData: CoreFoundation.CFString
export var kSecReturnPersistentRef: CoreFoundation.CFString
export var kSecReturnRef: CoreFoundation.CFString
export var kSecRevocationCRLMethod: Swift.UInt
export var kSecRevocationNetworkAccessDisabled: Swift.UInt
export var kSecRevocationOCSPMethod: Swift.UInt
export var kSecRevocationPreferCRL: Swift.UInt
export var kSecRevocationRequirePositiveResponse: Swift.UInt
export var kSecRevocationUseAnyAvailableMethod: Swift.UInt
export var kSecSharedPassword: CoreFoundation.CFString
export var kSecTrustCertificateTransparency: CoreFoundation.CFString
export var kSecTrustCertificateTransparencyWhiteList: CoreFoundation.CFString
export var kSecTrustEvaluationDate: CoreFoundation.CFString
export var kSecTrustExtendedValidation: CoreFoundation.CFString
export var kSecTrustOrganizationName: CoreFoundation.CFString
export var kSecTrustResultValue: CoreFoundation.CFString
export var kSecTrustRevocationChecked: CoreFoundation.CFString
export var kSecTrustRevocationValidUntilDate: CoreFoundation.CFString
export var kSecUseAuthenticationContext: CoreFoundation.CFString
export var kSecUseAuthenticationUI: CoreFoundation.CFString
export var kSecUseAuthenticationUIAllow: CoreFoundation.CFString
export var kSecUseAuthenticationUIFail: CoreFoundation.CFString
export var kSecUseAuthenticationUISkip: CoreFoundation.CFString
export var kSecUseDataProtectionKeychain: CoreFoundation.CFString
export var kSecUseItemList: CoreFoundation.CFString
export var kSecUseNoAuthenticationUI: CoreFoundation.CFString
export var kSecUseOperationPrompt: CoreFoundation.CFString
export var kSecValueData: CoreFoundation.CFString
export var kSecValuePersistentRef: CoreFoundation.CFString
export var kSecValueRef: CoreFoundation.CFString
/**
 * @paramLabel _
 */
export function sec_certificate_copy_ref(param1: Security.OS_sec_certificate): Swift.Unmanaged<Security.SecCertificate>;
/**
 * @paramLabel _
 */
export function sec_certificate_create(param1: Security.SecCertificate): Security.OS_sec_certificate;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_identity_access_certificates(param1: Security.OS_sec_identity, param2: (param0: (Security.OS_sec_certificate))=> void): Swift.Bool;
/**
 * @paramLabel _
 */
export function sec_identity_copy_certificates_ref(param1: Security.OS_sec_identity): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 */
export function sec_identity_copy_ref(param1: Security.OS_sec_identity): Swift.Unmanaged<Security.SecIdentity>;
/**
 * @paramLabel _
 */
export function sec_identity_create(param1: Security.SecIdentity): Security.OS_sec_identity;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_identity_create_with_certificates(param1: Security.SecIdentity, param2: CoreFoundation.CFArray): Security.OS_sec_identity;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_access_distinguished_names(param1: Security.OS_sec_protocol_metadata, param2: (param0: (Dispatch.__DispatchData))=> void): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_access_ocsp_response(param1: Security.OS_sec_protocol_metadata, param2: (param0: (Dispatch.__DispatchData))=> void): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_access_peer_certificate_chain(param1: Security.OS_sec_protocol_metadata, param2: (param0: (Security.OS_sec_certificate))=> void): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_access_pre_shared_keys(param1: Security.OS_sec_protocol_metadata, param2: (param0: [Dispatch.__DispatchData, Dispatch.__DispatchData])=> void): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_access_supported_signature_algorithms(param1: Security.OS_sec_protocol_metadata, param2: (param0: (Swift.UInt16))=> void): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_challenge_parameters_are_equal(param1: Security.OS_sec_protocol_metadata, param2: Security.OS_sec_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_copy_peer_public_key(param1: Security.OS_sec_protocol_metadata): Dispatch.__DispatchData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_create_secret(param1: Security.OS_sec_protocol_metadata, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.Int8>, param4: Swift.Int): Dispatch.__DispatchData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_create_secret_with_context(param1: Security.OS_sec_protocol_metadata, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.Int8>, param4: Swift.Int, param5: Swift.UnsafePointer<Swift.UInt8>, param6: Swift.Int): Dispatch.__DispatchData;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_get_early_data_accepted(param1: Security.OS_sec_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_get_negotiated_ciphersuite(param1: Security.OS_sec_protocol_metadata): Swift.UInt16;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_get_negotiated_protocol(param1: Security.OS_sec_protocol_metadata): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_get_negotiated_protocol_version(param1: Security.OS_sec_protocol_metadata): Security.SSLProtocol;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_get_negotiated_tls_ciphersuite(param1: Security.OS_sec_protocol_metadata): Security.tls_ciphersuite_t;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_get_negotiated_tls_protocol_version(param1: Security.OS_sec_protocol_metadata): Security.tls_protocol_version_t;
/**
 * @paramLabel _
 */
export function sec_protocol_metadata_get_server_name(param1: Security.OS_sec_protocol_metadata): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_metadata_peers_are_equal(param1: Security.OS_sec_protocol_metadata, param2: Security.OS_sec_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_add_pre_shared_key(param1: Security.OS_sec_protocol_options, param2: Dispatch.__DispatchData, param3: Dispatch.__DispatchData): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_add_tls_application_protocol(param1: Security.OS_sec_protocol_options, param2: Swift.UnsafePointer<Swift.Int8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_add_tls_ciphersuite(param1: Security.OS_sec_protocol_options, param2: Swift.UInt16): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_add_tls_ciphersuite_group(param1: Security.OS_sec_protocol_options, param2: Security.SSLCiphersuiteGroup): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_append_tls_ciphersuite(param1: Security.OS_sec_protocol_options, param2: Security.tls_ciphersuite_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_append_tls_ciphersuite_group(param1: Security.OS_sec_protocol_options, param2: Security.tls_ciphersuite_group_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_are_equal(param1: Security.OS_sec_protocol_options, param2: Security.OS_sec_protocol_options): Swift.Bool;
export function sec_protocol_options_get_default_max_dtls_protocol_version(): Security.tls_protocol_version_t;
export function sec_protocol_options_get_default_max_tls_protocol_version(): Security.tls_protocol_version_t;
export function sec_protocol_options_get_default_min_dtls_protocol_version(): Security.tls_protocol_version_t;
export function sec_protocol_options_get_default_min_tls_protocol_version(): Security.tls_protocol_version_t;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_challenge_block(param1: Security.OS_sec_protocol_options, param2: (param0: [Security.OS_sec_protocol_metadata, (param0: (Security.OS_sec_identity))=> void])=> void, param3: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_key_update_block(param1: Security.OS_sec_protocol_options, param2: (param0: [Security.OS_sec_protocol_metadata, (param0: void)=> void])=> void, param3: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_local_identity(param1: Security.OS_sec_protocol_options, param2: Security.OS_sec_identity): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_max_tls_protocol_version(param1: Security.OS_sec_protocol_options, param2: Security.tls_protocol_version_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_min_tls_protocol_version(param1: Security.OS_sec_protocol_options, param2: Security.tls_protocol_version_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_peer_authentication_required(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_pre_shared_key_selection_block(param1: Security.OS_sec_protocol_options, param2: (param0: [Security.OS_sec_protocol_metadata, Dispatch.__DispatchData, (param0: (Dispatch.__DispatchData))=> void])=> void, param3: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_diffie_hellman_parameters(param1: Security.OS_sec_protocol_options, param2: Dispatch.__DispatchData): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_false_start_enabled(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_is_fallback_attempt(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_max_version(param1: Security.OS_sec_protocol_options, param2: Security.SSLProtocol): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_min_version(param1: Security.OS_sec_protocol_options, param2: Security.SSLProtocol): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_ocsp_enabled(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_pre_shared_key_identity_hint(param1: Security.OS_sec_protocol_options, param2: Dispatch.__DispatchData): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_renegotiation_enabled(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_resumption_enabled(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_sct_enabled(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_server_name(param1: Security.OS_sec_protocol_options, param2: Swift.UnsafePointer<Swift.Int8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_tls_tickets_enabled(param1: Security.OS_sec_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function sec_protocol_options_set_verify_block(param1: Security.OS_sec_protocol_options, param2: (param0: [Security.OS_sec_protocol_metadata, Security.OS_sec_trust, (param0: (Swift.Bool))=> void])=> void, param3: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 */
export function sec_release(param1: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 */
export function sec_retain(param1: Swift.UnsafeMutableRawPointer): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 */
export function sec_trust_copy_ref(param1: Security.OS_sec_trust): Swift.Unmanaged<Security.SecTrust>;
/**
 * @paramLabel _
 */
export function sec_trust_create(param1: Security.SecTrust): Security.OS_sec_trust;
export var SECURITY_TYPE_UNIFICATION: Swift.Int32
export var SEC_OS_IPHONE: Swift.Int32
export var SEC_OS_OSX: Swift.Int32
export var SEC_OS_OSX_INCLUDES: Swift.Bool