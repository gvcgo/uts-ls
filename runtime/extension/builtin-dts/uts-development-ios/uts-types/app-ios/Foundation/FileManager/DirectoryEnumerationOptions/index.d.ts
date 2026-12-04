import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FileManager{
    /**
     * Options for enumerating the contents of directories.
     */
    export class DirectoryEnumerationOptions{
        /**
         * Creates a directory enumeration options value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option to perform a shallow enumeration that doesn’t descend into directories.
         */
        static skipsSubdirectoryDescendants: Foundation.FileManager.DirectoryEnumerationOptions
        /**
         * An option to treat packages like files and not descend into their contents.
         */
        static skipsPackageDescendants: Foundation.FileManager.DirectoryEnumerationOptions
        /**
         * An option to skip hidden files.
         */
        static skipsHiddenFiles: Foundation.FileManager.DirectoryEnumerationOptions
        static includesDirectoriesPostOrder: Foundation.FileManager.DirectoryEnumerationOptions
        static producesRelativePathURLs: Foundation.FileManager.DirectoryEnumerationOptions
    }
}