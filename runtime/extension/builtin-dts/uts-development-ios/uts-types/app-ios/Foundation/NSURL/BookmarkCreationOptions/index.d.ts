import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSURL{
    /**
     * Options used when creating bookmark data.
     */
    export class BookmarkCreationOptions{
        /**
         * Initializes a new bookmark creation options structure.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Specifies that a bookmark created with this option should be created with minimal information.
         */
        static minimalBookmark: Foundation.NSURL.BookmarkCreationOptions
        /**
         * Specifies that the bookmark data should include properties required to create Finder alias files.
         */
        static suitableForBookmarkFile: Foundation.NSURL.BookmarkCreationOptions
        static withoutImplicitSecurityScope: Foundation.NSURL.BookmarkCreationOptions
    }
}