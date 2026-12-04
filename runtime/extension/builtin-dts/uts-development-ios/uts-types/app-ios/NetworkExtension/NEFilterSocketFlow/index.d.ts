import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A flow of network data that the filter examines.
 */
export class NEFilterSocketFlow extends NetworkExtension.NEFilterFlow{
    /**
     * An object containing details about the socket’s remote endpoint.
     */
    remoteEndpoint: NetworkExtension.NWEndpoint
    remoteHostname: Swift.String
    /**
     * An object containing details about the socket’s local endpoint.
     */
    localEndpoint: NetworkExtension.NWEndpoint
    /**
     * The protocol family of the socket.
     */
    socketFamily: Swift.Int32
    /**
     * The type of the socket.
     */
    socketType: Swift.Int32
    /**
     * The protocol of the socket.
     */
    socketProtocol: Swift.Int32
    constructor();
}