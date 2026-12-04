import * as Network from 'Network';

export namespace NWProtocolFramer{
    /**
     * A message for a custom protocol, in which you can store arbitrary key-value pairs.
     */
    export class Message extends Network.NWProtocolMetadata{
        /**
         * Initializes an empty message from within a framer implementation.
         * @paramLabel definition
         */
        constructor(definition: Network.NWProtocolFramer.Definition);
        /**
         * Initializes an empty message from within a framer implementation.
         * @paramLabel instance
         */
        constructor(instance: Network.NWProtocolFramer.Instance);
    }
}