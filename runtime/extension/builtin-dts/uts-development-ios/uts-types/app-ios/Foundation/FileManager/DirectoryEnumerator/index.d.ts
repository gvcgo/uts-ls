import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace FileManager{
    /**
     * An object that enumerates the contents of a directory.
     */
    export class DirectoryEnumerator extends Foundation.NSEnumerator{
        /**
         * A dictionary with the attributes of the most recently returned file or subdirectory (as referenced by the pathname).
         */
        fileAttributes: 
        /**
         * A dictionary with the attributes of the directory at which enumeration started.
         */
        directoryAttributes: 
        isEnumeratingDirectoryPostOrder: Swift.Bool
        /**
         * Causes the receiver to skip recursion into the most recently obtained subdirectory.
         */
        skipDescendents(): void;
        /**
         * The number of levels deep the current object is in the directory hierarchy being enumerated.
         */
        level: Swift.Int
        /**
         * Causes the receiver to skip recursion into the most recently obtained subdirectory.
         */
        skipDescendants(): void;
        constructor();
    }
}