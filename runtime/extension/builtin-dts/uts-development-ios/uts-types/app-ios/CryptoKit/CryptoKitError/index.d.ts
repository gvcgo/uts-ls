/**
 * General cryptography errors used by CryptoKit.
 */
export enum CryptoKitError{
    incorrectKeySize,
    incorrectParameterSize,
    authenticationFailure,
    underlyingCoreCryptoError,
    wrapFailure,
    unwrapFailure,
    invalidParameter,
}