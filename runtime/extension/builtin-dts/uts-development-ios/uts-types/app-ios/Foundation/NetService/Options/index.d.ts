import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NetService{
    /**
     * These constants specify options for a network service.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Specifies that the network service should not rename itself in the event of a name collision.
         */
        static noAutoRename: Foundation.NetService.Options
        static listenForConnections: Foundation.NetService.Options
    }
}