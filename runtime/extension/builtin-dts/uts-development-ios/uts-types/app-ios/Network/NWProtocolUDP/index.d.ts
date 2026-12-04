export * from "./Metadata"
export * from "./Options"

import * as Network from 'Network';

/**
 * A network protocol for connections that use the User Datagram Protocol.
 */
export class NWProtocolUDP extends Network.NWProtocol{
    /**
     * The system definition of the User Datagram Protocol.
     */
    static definition: Network.NWProtocolDefinition
}