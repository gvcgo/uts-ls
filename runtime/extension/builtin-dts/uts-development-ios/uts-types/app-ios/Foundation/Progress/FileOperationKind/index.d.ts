import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Progress{
    /**
     * The kind of file operation.
     */
    export class FileOperationKind{
        /**
         * Creates a new kind of file operation using the raw value of a string you specify.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates a new kind of file operation using the raw value of a string you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The progress is tracking a file download operation.
         */
        static downloading: Foundation.Progress.FileOperationKind
        /**
         * The progress is tracking file decompression after a download.
         */
        static decompressingAfterDownloading: Foundation.Progress.FileOperationKind
        /**
         * The progress is tracking the receipt of a file from another source.
         */
        static receiving: Foundation.Progress.FileOperationKind
        /**
         * The progress is tracking the copying of a file from source to destination.
         */
        static copying: Foundation.Progress.FileOperationKind
        /**
         * The progress is tracking a file upload operation.
         */
        static uploading: Foundation.Progress.FileOperationKind
        static duplicating: Foundation.Progress.FileOperationKind
    }
}