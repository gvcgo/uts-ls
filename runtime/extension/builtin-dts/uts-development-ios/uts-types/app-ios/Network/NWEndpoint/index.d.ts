/**
 * A local or remote endpoint in a network connection.
 */
export enum NWEndpoint{
    hostPort,
    service,
    unix,
    url,
    opaque,
}