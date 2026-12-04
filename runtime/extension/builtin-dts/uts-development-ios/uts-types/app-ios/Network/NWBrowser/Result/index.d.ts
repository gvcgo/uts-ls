export * from "./Change"
export * from "./Metadata"

import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWBrowser{
    /**
     * A set of discovered services and changes from the last result.
     */
    export class Result{
        /**
         * The discovered service endpoint.
         */
        endpoint: Network.NWEndpoint
        /**
         * The list of interfaces on which the service was discovered.
         */
        interfaces: Network.NWInterface[]
        /**
         * The metadata associated with the discovered service, such as the TXT record.
         */
        metadata: Network.NWBrowser.Result.Metadata
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}