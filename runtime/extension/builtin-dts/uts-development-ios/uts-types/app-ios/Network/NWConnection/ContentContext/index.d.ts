import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWConnection{
    /**
     * An object that represents a message to send or receive, containing protocol metadata and send properties.
     */
    export class ContentContext{
        /**
         * The identifier of the message, used for debugging.
         */
        identifier: Swift.String
        /**
         * A number of milliseconds after which sending the data associated with this context must begin, otherwise the data is discarded.
         */
        expirationMilliseconds: Swift.UInt64
        /**
         * A relative value of priority used to reorder contexts when sending.
         */
        relativePriority: Swift.Double
        /**
         * An optional message context that must be sent before the context you are sending.
         */
        antecedent: Network.NWConnection.ContentContext
        /**
         * A Boolean indicating whether this context represents the final message being sent or received.
         */
        isFinal: Swift.Bool
        /**
         * An array of protocol metadata used to configure per-message or per-packet properties.
         */
        protocolMetadata: Network.NWProtocolMetadata[]
        /**
         * Retreives the metadata associated with a specific protocol.
         * @paramLabel definition
         */
        protocolMetadata(definition: Network.NWProtocolDefinition): Network.NWProtocolMetadata;
        /**
         * Initializes a custom message context.
         * @paramLabel identifier
         * @paramLabel expiration
         * @paramLabel priority
         * @paramLabel isFinal
         * @paramLabel antecedent
         * @paramLabel metadata
         */
        constructor(identifier: Swift.String, expiration: Swift.UInt64, priority: Swift.Double, isFinal: Swift.Bool, antecedent: Network.NWConnection.ContentContext, metadata: Network.NWProtocolMetadata[]);
        /**
         * A static context representing a message with default properties.
         */
        static defaultMessage: Network.NWConnection.ContentContext
        /**
         * A static context that's marked as the final message in a connection.
         */
        static finalMessage: Network.NWConnection.ContentContext
        /**
         * A static context representing the total stream of bytes on a connection.
         */
        static defaultStream: Network.NWConnection.ContentContext
    }
}