/**
 * A mechanism for grouping related cipher suites.
 */
export enum SSLCiphersuiteGroup{
    default,
    compatibility,
    legacy,
    ATS,
    atsCompatibility,
}