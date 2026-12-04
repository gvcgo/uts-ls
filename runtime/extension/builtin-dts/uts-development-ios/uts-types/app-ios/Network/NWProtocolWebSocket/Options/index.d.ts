import * as Dispatch from 'Dispatch';
import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWProtocolWebSocket{
    /**
     * A container of options for configuring how WebSocket is used on a connection.
     */
    export class Options extends Network.NWProtocolOptions{
        /**
         * A Boolean indicating whether the connection automatically replies to Ping messages instead of delivering them to you.
         */
        autoReplyPing: Swift.Bool
        /**
         * The maximum allowed message size, in bytes, to be received by the WebSocket connection.
         */
        maximumMessageSize: Swift.Int
        /**
         * A Boolean indicating whether the WebSocket protocol skips its handshake and begins framing data once the underlying connection is established.
         */
        skipHandshake: Swift.Bool
        /**
         * Initializes a default set of WebSocket connection options.
         * @paramLabel _
         */
        constructor(param1: Network.NWProtocolWebSocket.Version);
        /**
         * Sets additional HTTP header fields to be sent by the client during the WebSocket handshake.
         * @paramLabel _
         */
        setAdditionalHeaders(param1: [Swift.String, Swift.String][]): void;
        /**
         * Adds to the list of supported application protocols that will be presented to a WebSocket server during connection establishment.
         * @paramLabel _
         */
        setSubprotocols(param1: Swift.String[]): void;
        /**
         * Sets a handler to react to as a server to inbound WebSocket client handshakes.
         * @paramLabel _
         * @paramLabel handler
         */
        setClientRequestHandler(param1: Dispatch.DispatchQueue, handler: (param0: [Swift.String[], [Swift.String, Swift.String][]])=> Network.NWProtocolWebSocket.Response): void;
    }
}