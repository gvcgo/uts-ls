import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FileManager{
    /**
     * Domain constants specifying base locations to use when you search for significant directories.
     */
    export class SearchPathDomainMask{
        /**
         * Creates a search path domain mask.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The user’s home directory—the place to install user’s personal items (
).
         */
        static userDomainMask: Foundation.FileManager.SearchPathDomainMask
        /**
         * The place to install items available to everyone on this machine.
         */
        static localDomainMask: Foundation.FileManager.SearchPathDomainMask
        /**
         * The place to install items available on the network (
).
         */
        static networkDomainMask: Foundation.FileManager.SearchPathDomainMask
        /**
         * A directory for system files provided by Apple (
) .
         */
        static systemDomainMask: Foundation.FileManager.SearchPathDomainMask
        /**
         * All domains. 
         */
        static allDomainsMask: Foundation.FileManager.SearchPathDomainMask
    }
}