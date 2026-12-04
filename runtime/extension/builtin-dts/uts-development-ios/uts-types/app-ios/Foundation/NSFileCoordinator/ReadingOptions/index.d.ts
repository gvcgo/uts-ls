import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSFileCoordinator{
    /**
     * Options to use when reading the contents or attributes of a file or directory.
     */
    export class ReadingOptions{
        /**
         * Instantiates a reading option using an unsigned integer.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static withoutChanges: Foundation.NSFileCoordinator.ReadingOptions
        static resolvesSymbolicLink: Foundation.NSFileCoordinator.ReadingOptions
        /**
         * Specify this constant if you want to read an item’s metadata without triggering a download.
         */
        static immediatelyAvailableMetadataOnly: Foundation.NSFileCoordinator.ReadingOptions
        /**
         * Specify this content when reading an item for the purpose of uploading its contents. 
         */
        static forUploading: Foundation.NSFileCoordinator.ReadingOptions
    }
}