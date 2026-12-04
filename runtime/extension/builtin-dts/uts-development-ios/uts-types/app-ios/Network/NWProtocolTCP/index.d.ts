export * from "./Metadata"
export * from "./Options"

import * as Network from 'Network';

/**
 * A network protocol for connections that use the Transmission Control Protocol.
 */
export class NWProtocolTCP extends Network.NWProtocol{
    /**
     * The system definition of the Transport Control Protocol.
     */
    static definition: Network.NWProtocolDefinition
}