import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSFileVersion{
    /**
     * Options for adding a new file version.
     */
    export class AddingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static byMoving: Foundation.NSFileVersion.AddingOptions
    }
}