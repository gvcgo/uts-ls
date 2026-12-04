import * as Network from 'Network';

export namespace NWProtocolFramer{
    /**
     * A container you use to add your custom protocol to a connection's protocol stack.
     */
    export class Options extends Network.NWProtocolOptions{
        /**
         * Initializes a set of protocol options with a custom framer definition.
         * @paramLabel definition
         */
        constructor(definition: Network.NWProtocolFramer.Definition);
    }
}