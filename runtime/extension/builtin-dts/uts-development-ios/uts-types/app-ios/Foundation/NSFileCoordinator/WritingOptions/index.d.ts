import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSFileCoordinator{
    /**
     * Options to use when changing the contents or attributes of a file or directory.
     */
    export class WritingOptions{
        /**
         * Instantiates a writing option using an unsigned integer.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static forDeleting: Foundation.NSFileCoordinator.WritingOptions
        static forMoving: Foundation.NSFileCoordinator.WritingOptions
        static forMerging: Foundation.NSFileCoordinator.WritingOptions
        static forReplacing: Foundation.NSFileCoordinator.WritingOptions
        /**
         * Select this option when writing to change the file’s metadata only and not its contents.
         */
        static contentIndependentMetadataOnly: Foundation.NSFileCoordinator.WritingOptions
    }
}