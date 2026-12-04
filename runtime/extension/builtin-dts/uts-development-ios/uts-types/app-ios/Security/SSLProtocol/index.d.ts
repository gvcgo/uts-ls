/**
 * An enumeration of valid SSL protocol versions.
 */
export enum SSLProtocol{
    sslProtocolUnknown,
    tlsProtocol1,
    tlsProtocol11,
    tlsProtocol12,
    dtlsProtocol1,
    tlsProtocol13,
    dtlsProtocol12,
    tlsProtocolMaxSupported,
    sslProtocol2,
    sslProtocol3,
    sslProtocol3Only,
    tlsProtocol1Only,
    sslProtocolAll,
}