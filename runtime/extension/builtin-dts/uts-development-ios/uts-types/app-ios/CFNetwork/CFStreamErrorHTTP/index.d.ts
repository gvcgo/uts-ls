/**
 * Error codes that a read stream for an HTTP request may return.
 */
export enum CFStreamErrorHTTP{
    parseFailure,
    redirectionLoop,
    badURL,
}