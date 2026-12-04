import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FileManager{
    /**
     * Options for specifying the behavior of file replacement operations.
     */
    export class ItemReplacementOptions{
        /**
         * Creates a value for a file replacement operation.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Only metadata from the new item is used, and metadata from the original item isn’t preserved (default).
         */
        static usingNewMetadataOnly: Foundation.FileManager.ItemReplacementOptions
        /**
         * The backup item remains in place after a successful replacement.
         */
        static withoutDeletingBackupItem: Foundation.FileManager.ItemReplacementOptions
    }
}