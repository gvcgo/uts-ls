import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as Network from 'Network';

export namespace NWProtocolWebSocket{
    /**
     * A WebSocket message you configure when sending and receiving packets.
     */
    export class Metadata extends Network.NWProtocolMetadata{
        /**
         * The type code of a WebSocket message.
         */
        opcode: Network.NWProtocolWebSocket.Opcode
        /**
         * Initializes a WebSocket message with a specific type code.
         * @paramLabel opcode
         */
        constructor(opcode: Network.NWProtocolWebSocket.Opcode);
        /**
         * The close code on a WebSocket message.
         */
        closeCode: Network.NWProtocolWebSocket.CloseCode
        /**
         * Sets a handler on a Ping message to be invoked when the corresponding Pong message is received.
         * @paramLabel _
         * @paramLabel handler
         */
        setPongHandler(param1: Dispatch.DispatchQueue, handler: (param0: (Network.NWError))=> void): void;
        /**
         * The subprotocol selected by the server during the WebSocket handshake.
         */
        selectedSubprotocol: Swift.String
        /**
         * Additional HTTP headers sent by the server during the WebSocket handshake.
         */
        additionalServerHeaders: [Swift.String, Swift.String][]
    }
}