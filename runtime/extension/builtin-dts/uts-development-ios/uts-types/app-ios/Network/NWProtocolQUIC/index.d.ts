export * from "./Metadata"
export * from "./ApplicationError"
export * from "./Options"

import * as Network from 'Network';

/**
 * A network protocol for connections that use the QUIC transport protocol.
 */
export class NWProtocolQUIC extends Network.NWProtocol{
    /**
     * The system definition of the QUIC transport protocol.
     */
    static definition: Network.NWProtocolDefinition
}