export * from "./Response"
export * from "./Metadata"
export * from "./Options"
export * from "./CloseCode"
export * from "./Opcode"
export * from "./Version"

import * as Network from 'Network';

/**
 * A network protocol for connections that use WebSocket.
 */
export class NWProtocolWebSocket extends Network.NWProtocol{
    /**
     * The system definition of the WebSocket protocol.
     */
    static definition: Network.NWProtocolDefinition
}