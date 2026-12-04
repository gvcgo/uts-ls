export * from "./ResolverConfiguration"

import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWParameters{
    /**
     * An object that defines the privacy requirements for a set of connections.
     */
    export class PrivacyContext{
        /**
         * The description string you provide when creating the context.
         */
        debugDescription: Swift.String
        /**
         * The privacy context that applies to all connections that do not use a custom context.
         */
        static default: Network.NWParameters.PrivacyContext
        /**
         * Initializes a privacy context with a description string.
         * @paramLabel description
         */
        constructor(description: Swift.String);
        /**
         * Flushes all cached data, such as TLS session state, created by connections associated with the privacy context.
         */
        flushCache(): void;
        /**
         * Disables system logging of connection activity. 
         */
        disableLogging(): void;
        /**
         * Requires that any DNS name resolution for connections associated with this context use encrypted transports, such as TLS or HTTPS.
         * @paramLabel _
         * @paramLabel fallbackResolver
         */
        requireEncryptedNameResolution(param1: Swift.Bool, fallbackResolver: Network.NWParameters.PrivacyContext.ResolverConfiguration): void;
    }
}