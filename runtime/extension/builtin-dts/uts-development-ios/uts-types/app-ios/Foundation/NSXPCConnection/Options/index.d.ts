import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSXPCConnection{
    /**
     * Options that you can pass to a connection.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static privileged: Foundation.NSXPCConnection.Options
    }
}