export * from "./Metadata"
export * from "./Options"

import * as Network from 'Network';

/**
 * A network protocol for connections that use Transport Layer Security.
 */
export class NWProtocolTLS extends Network.NWProtocol{
    /**
     * The system definition of the Transport Layer Security protocol.
     */
    static definition: Network.NWProtocolDefinition
}