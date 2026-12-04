import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSFileVersion{
    /**
     * Options for replacing a file version.
     */
    export class ReplacingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static byMoving: Foundation.NSFileVersion.ReplacingOptions
    }
}