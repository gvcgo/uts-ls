/**
 * Groups that collect ciphersuites of comparable security properties.
 */
export enum tls_ciphersuite_group_t{
    default,
    compatibility,
    legacy,
    ats,
    ats_compatibility,
}