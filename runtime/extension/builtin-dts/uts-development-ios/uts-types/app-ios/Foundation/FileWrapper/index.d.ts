export * from "./WritingOptions"
export * from "./ReadingOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A representation of a node (a file, directory, or symbolic link) in the file system.
 */
export class FileWrapper extends ObjectiveC.NSObject{
    /**
     * Initializes the receiver as a regular-file file wrapper from given serialized data.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: Foundation.FileWrapper.ReadingOptions);
    /**
     * Initializes the receiver as a regular-file file wrapper from given serialized data.
     * @paramLabel directoryWithFileWrappers
     */
    constructor(directoryWithFileWrappers: );
    /**
     * Initializes the receiver as a regular-file file wrapper from given serialized data.
     * @paramLabel regularFileWithContents
     */
    constructor(regularFileWithContents: Foundation.Data);
    /**
     * Initializes the receiver as a regular-file file wrapper from given serialized data.
     * @paramLabel symbolicLinkWithDestinationURL
     */
    constructor(symbolicLinkWithDestinationURL: Foundation.URL);
    /**
     * Initializes the receiver as a regular-file file wrapper from given serialized data.
     * @paramLabel serializedRepresentation
     */
    constructor(serializedRepresentation: Foundation.Data);
    /**
     * Initializes the receiver as a regular-file file wrapper from given serialized data.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * This property contains a boolean value indicating whether the file wrapper is a directory file wrapper.
     */
    isDirectory: Swift.Bool
    /**
     * This property contains a boolean value that indicates whether the file wrapper object is a regular-file.
     */
    isRegularFile: Swift.Bool
    /**
     * A boolean that indicates whether the file wrapper object is a symbolic-link file wrapper.
     */
    isSymbolicLink: Swift.Bool
    /**
     * The preferred filename for the file wrapper object.
     */
    preferredFilename: Swift.String
    /**
     * The filename of the file wrapper object
     */
    filename: Swift.String
    /**
     * A dictionary of file attributes.
     */
    fileAttributes: 
    /**
     * Indicates whether the contents of a file wrapper matches a directory, regular file, or symbolic link on disk.
     * @paramLabel of
     */
    matchesContents(of: Foundation.URL): Swift.Bool;
    /**
     * Recursively rereads the entire contents of a file wrapper from the specified location on disk.
     * @paramLabel from
     * @paramLabel options
     */
    read(from: Foundation.URL, options: Foundation.FileWrapper.ReadingOptions): void;
    /**
     * Recursively writes the entire contents of a file wrapper to a given file-system URL.
     * @paramLabel to
     * @paramLabel options
     * @paramLabel originalContentsURL
     */
    write(to: Foundation.URL, options: Foundation.FileWrapper.WritingOptions, originalContentsURL: Foundation.URL): void;
    /**
     * The contents of the file wrapper as an opaque data object.
     */
    serializedRepresentation: Foundation.Data
    /**
     * Adds a child file wrapper to the receiver, which must be a directory file wrapper.
     * @paramLabel _
     */
    addFileWrapper(param1: Foundation.FileWrapper): Swift.String;
    /**
     * Creates a regular-file file wrapper with the given contents and adds it to the receiver, which must be a directory file wrapper.
     * @paramLabel withContents
     * @paramLabel preferredFilename
     */
    addRegularFile(withContents: Foundation.Data, preferredFilename: Swift.String): Swift.String;
    /**
     * Removes a child file wrapper from the receiver, which must be a directory file wrapper.
     * @paramLabel _
     */
    removeFileWrapper(param1: Foundation.FileWrapper): void;
    /**
     * The file wrappers contained by a directory file wrapper.
     */
    fileWrappers: 
    /**
     * Returns the dictionary key used by a directory to identify a given file wrapper.
     * @paramLabel _
     */
    keyForChildFileWrapper(param1: Foundation.FileWrapper): Swift.String;
    /**
     * The contents of the file-system node associated with a regular-file file wrapper.
     */
    regularFileContents: Foundation.Data
    /**
     * The URL referenced by the file wrapper object, which must be a symbolic-link file wrapper.
     */
    symbolicLinkDestinationURL: Foundation.URL
    /**
     * Initializes the receiver as a regular-file file wrapper from given serialized data.
     */
    constructor();
}