/**
 * Trust evaluation result codes.
 */
export enum SecTrustResultType{
    invalid,
    proceed,
    deny,
    unspecified,
    recoverableTrustFailure,
    fatalTrustFailure,
    otherError,
}