import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to manage a TCP connection, with or without TLS.
 */
export class NWTCPConnection extends ObjectiveC.NSObject{
    /**
     * This convenience initializer can be used to create a new connection that will only be connected if there exists a better path (as determined by the system) to the remote endpoint of the original connection.
     * @paramLabel upgradeFor
     */
    constructor(upgradeFor: NetworkExtension.NWTCPConnection);
    /**
     * The status of the connection.
     */
    state: NetworkExtension.NWTCPConnectionState
    /**
     * The viability of a TCP connection indicates whether or not data can be transferred.
     */
    isViable: Swift.Bool
    /**
     * If a connection has a better path, new connections would use a different interface.
     */
    hasBetterPath: Swift.Bool
    /**
     * The destination endpoint with which this connection was created.
     */
    endpoint: NetworkExtension.NWEndpoint
    /**
     * The network path over which the connection was established.
     */
    connectedPath: NetworkExtension.NWPath
    /**
     * The IP address endpoint from which the connection was established.
     */
    localAddress: NetworkExtension.NWEndpoint
    /**
     * The IP address endpoint to which the connection was established.
     */
    remoteAddress: NetworkExtension.NWEndpoint
    /**
     * The TXT record associated with a connected Bonjour service endpoint.
     */
    txtRecord: Foundation.Data
    /**
     * The connection-wide error property.
     */
    error: Error
    /**
     * Cancel the connection.
     */
    cancel(): void;
    /**
     * Read a certain number of bytes on a connection.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    readLength(param1: Swift.Int, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Read the requested range of bytes.
     * @paramLabel _
     * @paramLabel maximumLength
     * @paramLabel completionHandler
     */
    readMinimumLength(param1: Swift.Int, maximumLength: Swift.Int, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Write the data to the connection.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    write(param1: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Close the connection for writing.
     */
    writeClose(): void;
    /**
     * This convenience initializer can be used to create a new connection that will only be connected if there exists a better path (as determined by the system) to the remote endpoint of the original connection.
     */
    constructor();
}