import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Network from 'Network';

export namespace NWConnectionGroup{
    /**
     * An object that represents a message that you send or receive within a group, and that contains protocol metadata and send properties.
     */
    export class Message extends Network.NWConnection.ContentContext{
        /**
         * A static object you use to send a message with default properties.
         */
        static default: Network.NWConnectionGroup.Message
        /**
         * The endpoint that originates the message you receive.
         */
        remoteEndpoint: Network.NWEndpoint
        /**
         * The local address and port you use to receive the message.
         */
        localEndpoint: Network.NWEndpoint
        /**
         * @paramLabel definition
         */
        metadata(definition: Network.NWProtocolDefinition): Network.NWProtocolMetadata;
        /**
         * The network path on which you receive the message.
         */
        path: Network.NWPath
        /**
         * Sends a reply to the specific endpoint that originates a group message you receive.
         * @paramLabel content
         * @paramLabel message
         */
        reply(content: Foundation.Data, message: Network.NWConnectionGroup.Message): void;
        /**
         * Converts a message you receive from an endpoint into a connection object that you use for long-term communication with that endpoint.
         */
        extractConnection(): Network.NWConnection;
        /**
         * Initializes a custom message context you use to send data.
         * @paramLabel identifier
         * @paramLabel expiration
         * @paramLabel priority
         * @paramLabel isFinal
         * @paramLabel antecedent
         * @paramLabel metadata
         */
        constructor(identifier: Swift.String, expiration: Swift.UInt64, priority: Swift.Double, isFinal: Swift.Bool, antecedent: Network.NWConnection.ContentContext, metadata: Network.NWProtocolMetadata[]);
    }
}