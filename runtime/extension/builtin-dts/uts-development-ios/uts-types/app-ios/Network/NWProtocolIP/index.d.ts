export * from "./Metadata"
export * from "./ECN"
export * from "./Options"

import * as Network from 'Network';

/**
 * A network protocol for configuring the Internet Protocol on connections.
 */
export class NWProtocolIP extends Network.NWProtocol{
    /**
     * The system definition of the Internet Protocol.
     */
    static definition: Network.NWProtocolDefinition
}