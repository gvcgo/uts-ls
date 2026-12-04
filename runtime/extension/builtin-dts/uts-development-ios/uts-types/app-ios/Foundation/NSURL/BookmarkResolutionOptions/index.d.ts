import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSURL{
    /**
     * Options used when resolving bookmark data.
     */
    export class BookmarkResolutionOptions{
        /**
         * Initializes a new resolution options structure.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Specifies that no UI feedback should accompany resolution of the bookmark data.
         */
        static withoutUI: Foundation.NSURL.BookmarkResolutionOptions
        /**
         * Specifies that no volume should be mounted during resolution of the bookmark data.
         */
        static withoutMounting: Foundation.NSURL.BookmarkResolutionOptions
        static withoutImplicitStartAccessing: Foundation.NSURL.BookmarkResolutionOptions
    }
}