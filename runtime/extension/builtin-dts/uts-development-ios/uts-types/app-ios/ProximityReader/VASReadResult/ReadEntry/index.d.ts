export * from "./Status"

import * as ProximityReader from 'ProximityReader';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace VASReadResult{
    /**
     * An object containing encrypted data associated with a customer’s loyalty or reward pass.
     */
    export class ReadEntry{
        /**
         * The stable identity of the entity associated with this instance.
         */
        id: Swift.String
        /**
         * The encrypted content of the pass stored in Wallet, which contains
 
the loyalty or reward pass identifier.
         */
        customerVASData: Foundation.Data
        /**
         * The status word that represents the outcome of the VAS read
 
attempt for this reward pass.
         */
        status: ProximityReader.VASReadResult.ReadEntry.Status
    }
}