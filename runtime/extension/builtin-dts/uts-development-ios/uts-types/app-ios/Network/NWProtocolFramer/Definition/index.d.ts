import * as Network from 'Network';

export namespace NWProtocolFramer{
    /**
     * A custom protocol definition you use to associate messages with protocol options. 
     */
    export class Definition extends Network.NWProtocolDefinition{
        /**
         * Initializes a new protocol definition based on your protocol implementation.
         * @paramLabel implementation
         */
        constructor(implementation: Network.NWProtocolFramerImplementation.Type);
    }
}