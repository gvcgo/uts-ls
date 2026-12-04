export * from "./Status"

import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWProtocolWebSocket{
    /**
     * A WebSocket handshake reponse sent from a server to a client.
     */
    export class Response{
        /**
         * The status of a WebSocket server response.
         */
        status: Network.NWProtocolWebSocket.Response.Status
        /**
         * The selected subprotocol in a WebSocket server response.
         */
        subprotocol: Swift.String
        /**
         * Any additional HTTP headers in a WebSocket server response.
         */
        additionalHeaders: [Swift.String, Swift.String][]
        /**
         * Initializes a WebSocket server response with a status, selected subprotocol, and additional HTTP headers.
         * @paramLabel status
         * @paramLabel subprotocol
         * @paramLabel additionalHeaders
         */
        constructor(status: Network.NWProtocolWebSocket.Response.Status, subprotocol: Swift.String, additionalHeaders: [Swift.String, Swift.String][]);
    }
}