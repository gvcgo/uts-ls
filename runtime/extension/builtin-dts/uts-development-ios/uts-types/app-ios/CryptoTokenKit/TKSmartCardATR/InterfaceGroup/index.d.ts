import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Foundation from 'Foundation';

export namespace TKSmartCardATR{
    /**
     * A single interface-bytes group for a Smart Card ATR (Answer to Reset).
     */
    export class InterfaceGroup extends ObjectiveC.NSObject{
        /**
         * The TA interface byte of ATR group, or 
 if TA is not present.
         */
        ta: Foundation.NSNumber
        /**
         * The TB interface byte of ATR group, or 
 if TB is not present.
         */
        tb: Foundation.NSNumber
        /**
         * The TC interface byte of ATR group, or 
 if TC is not present.
         */
        tc: Foundation.NSNumber
        /**
         * The protocol for this group.
         */
        protocol: Foundation.NSNumber
        constructor();
    }
}