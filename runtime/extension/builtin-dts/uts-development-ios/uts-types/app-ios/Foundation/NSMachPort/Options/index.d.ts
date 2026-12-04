import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSMachPort{
    /**
     * Used to remove access rights to a mach port when the 
 object is invalidated or destroyed.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Deallocate a send right when the 
 object is invalidated or destroyed.
         */
        static deallocateSendRight: Foundation.NSMachPort.Options
        /**
         * Remove a receive right when the 
 object is invalidated or destroyed.
         */
        static deallocateReceiveRight: Foundation.NSMachPort.Options
    }
}