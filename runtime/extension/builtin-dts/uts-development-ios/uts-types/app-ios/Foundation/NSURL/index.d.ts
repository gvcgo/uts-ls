export * from "./BookmarkResolutionOptions"
export * from "./BookmarkCreationOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing the location of a resource that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSURL extends ObjectiveC.NSObject{
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel scheme
     * @paramLabel host
     * @paramLabel path
     */
    constructor(scheme: Swift.String, host: Swift.String, path: Swift.String);
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel fileURLWithPath
     * @paramLabel isDirectory
     * @paramLabel relativeTo
     */
    constructor(fileURLWithPath: Swift.String, isDirectory: Swift.Bool, relativeTo: Foundation.URL);
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel fileURLWithPath
     * @paramLabel relativeTo
     */
    constructor(fileURLWithPath: Swift.String, relativeTo: Foundation.URL);
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel fileURLWithPath
     * @paramLabel isDirectory
     */
    constructor(fileURLWithPath: Swift.String, isDirectory: Swift.Bool);
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel fileURLWithPath
     */
    constructor(fileURLWithPath: Swift.String);
    /**
     * Returns a new URL object initialized with a C string representing a local file system path.
     * @paramLabel withPath
     * @paramLabel isDirectory
     * @paramLabel relativeTo
     */
    static fileURL(withPath: Swift.String, isDirectory: Swift.Bool, relativeTo: Foundation.URL): Foundation.URL;
    /**
     * Returns a new URL object initialized with a C string representing a local file system path.
     * @paramLabel withPath
     * @paramLabel relativeTo
     */
    static fileURL(withPath: Swift.String, relativeTo: Foundation.URL): Foundation.URL;
    /**
     * Returns a new URL object initialized with a C string representing a local file system path.
     * @paramLabel withPath
     * @paramLabel isDirectory
     */
    static fileURL(withPath: Swift.String, isDirectory: Swift.Bool): Foundation.URL;
    /**
     * Returns a new URL object initialized with a C string representing a local file system path.
     * @paramLabel withPath
     */
    static fileURL(withPath: Swift.String): Foundation.URL;
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel fileURLWithFileSystemRepresentation
     * @paramLabel isDirectory
     * @paramLabel relativeTo
     */
    constructor(fileURLWithFileSystemRepresentation: Swift.UnsafePointer<Swift.Int8>, isDirectory: Swift.Bool, relativeTo: Foundation.URL);
    /**
     * Returns a new URL object initialized with a C string representing a local file system path.
     * @paramLabel withFileSystemRepresentation
     * @paramLabel isDirectory
     * @paramLabel relativeTo
     */
    static fileURL(withFileSystemRepresentation: Swift.UnsafePointer<Swift.Int8>, isDirectory: Swift.Bool, relativeTo: Foundation.URL): Foundation.URL;
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel string
     * @paramLabel relativeTo
     */
    constructor(_string: Swift.String, relativeTo: Foundation.URL);
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel dataRepresentation
     * @paramLabel relativeTo
     */
    constructor(dataRepresentation: Foundation.Data, relativeTo: Foundation.URL);
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel absoluteURLWithDataRepresentation
     * @paramLabel relativeTo
     */
    constructor(absoluteURLWithDataRepresentation: Foundation.Data, relativeTo: Foundation.URL);
    /**
     * @paramLabel withDataRepresentation
     * @paramLabel relativeTo
     */
    static absoluteURL(withDataRepresentation: Foundation.Data, relativeTo: Foundation.URL): Foundation.URL;
    dataRepresentation: Foundation.Data
    /**
     * The URL string for the receiver as an absolute URL. (read-only)
     */
    absoluteString: Swift.String
    /**
     * A string representation of the relative portion of the URL. (read-only)
     */
    relativeString: Swift.String
    /**
     * The base URL. (read-only)
     */
    baseURL: Foundation.URL
    /**
     * An absolute URL that refers to the same resource as the receiver. (read-only)
     */
    absoluteURL: Foundation.URL
    /**
     * The scheme. (read-only)
     */
    scheme: Swift.String
    /**
     * The resource specifier. (read-only)
     */
    resourceSpecifier: Swift.String
    /**
     * The host, conforming to RFC 1808. (read-only)
     */
    host: Swift.String
    /**
     * The port, conforming to RFC 1808.
     */
    port: Foundation.NSNumber
    /**
     * The user name, conforming to RFC 1808.
     */
    user: Swift.String
    /**
     * The password conforming to RFC 1808. (read-only)
     */
    password: Swift.String
    /**
     * The path, conforming to RFC 1808. (read-only)
     */
    path: Swift.String
    /**
     * The fragment identifier, conforming to RFC 1808. (read-only)
     */
    fragment: Swift.String
    /**
     * The parameter string conforming to RFC 1808. (read-only)
     */
    parameterString: Swift.String
    /**
     * The query string, conforming to RFC 1808.
     */
    query: Swift.String
    /**
     * The relative path, conforming to RFC 1808. (read-only)
     */
    relativePath: Swift.String
    /**
     * A Boolean value that indicates whether the URL string’s path represents a directory.
     */
    hasDirectoryPath: Swift.Bool
    /**
     * Fills the provided buffer with a C string representing a local file system path.
     * @paramLabel _
     * @paramLabel maxLength
     */
    getFileSystemRepresentation(param1: Swift.UnsafeMutablePointer<Swift.Int8>, maxLength: Swift.Int): Swift.Bool;
    /**
     * A C string containing the URL’s file system path. (read-only)
     */
    fileSystemRepresentation: Swift.UnsafePointer<Swift.Int8>
    /**
     * A boolean value that determines whether the receiver is a file URL.
     */
    isFileURL: Swift.Bool
    /**
     * A copy of the URL with any instances of 
 or 
 removed from its path. (read-only)
     */
    standardized: Foundation.URL
    /**
     * Returns whether the resource pointed to by a file URL can be reached.
     * @paramLabel _
     */
    checkResourceIsReachableAndReturnError(param1: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * Returns whether the URL is a file reference URL.
     */
    isFileReferenceURL(): Swift.Bool;
    /**
     * Returns a new file reference URL that points to the same resource as the receiver.
     */
    fileReferenceURL(): Foundation.URL;
    /**
     * A file path URL that points to the same resource as the URL object. (read-only)
     */
    filePathURL: Foundation.URL
    /**
     * Returns the value of the resource property for the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    getResourceValue(param1: Swift.AutoreleasingUnsafeMutablePointer, forKey: Foundation.URLResourceKey): void;
    /**
     * Returns the resource values for properties identified by a specified array of keys contained in specified bookmark data.
     * @paramLabel forKeys
     */
    resourceValues(forKeys: Foundation.URLResourceKey[]): ;
    /**
     * Sets the URL’s resource property for a given key to a given value.
     * @paramLabel _
     * @paramLabel forKey
     */
    setResourceValue(param1: any, forKey: Foundation.URLResourceKey): void;
    /**
     * Sets the URL’s resource properties for a given set of keys to a given set of values.
     * @paramLabel _
     */
    setResourceValues(param1: ): void;
    /**
     * Removes the cached resource value identified by a given key from the URL object.
     * @paramLabel forKey
     */
    removeCachedResourceValue(forKey: Foundation.URLResourceKey): void;
    /**
     * Removes all cached resource values and temporary resource values from the URL object.
     */
    removeAllCachedResourceValues(): void;
    /**
     * Sets a temporary resource value on the URL object.
     * @paramLabel _
     * @paramLabel forKey
     */
    setTemporaryResourceValue(param1: any, forKey: Foundation.URLResourceKey): void;
    /**
     * Returns a bookmark for the URL, created with specified options and resource values.
     * @paramLabel options
     * @paramLabel includingResourceValuesForKeys
     * @paramLabel relativeTo
     */
    bookmarkData(options: Foundation.NSURL.BookmarkCreationOptions, includingResourceValuesForKeys: Foundation.URLResourceKey[], relativeTo: Foundation.URL): Foundation.Data;
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel resolvingBookmarkData
     * @paramLabel options
     * @paramLabel relativeTo
     * @paramLabel bookmarkDataIsStale
     */
    constructor(resolvingBookmarkData: Foundation.Data, options: Foundation.NSURL.BookmarkResolutionOptions, relativeTo: Foundation.URL, bookmarkDataIsStale: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>);
    /**
     * Returns the resource values for properties identified by a specified array of keys contained in specified bookmark data.
     * @paramLabel forKeys
     * @paramLabel fromBookmarkData
     */
    static resourceValues(forKeys: Foundation.URLResourceKey[], fromBookmarkData: Foundation.Data): ;
    /**
     * Creates an alias file on disk at a specified location with specified bookmark data.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel options
     */
    static writeBookmarkData(param1: Foundation.Data, to: Foundation.URL, options: Swift.Int): void;
    /**
     * Returns a bookmark for the URL, created with specified options and resource values.
     * @paramLabel withContentsOf
     */
    static bookmarkData(withContentsOf: Foundation.URL): Foundation.Data;
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     * @paramLabel resolvingAliasFileAt
     * @paramLabel options
     */
    constructor(resolvingAliasFileAt: Foundation.URL, options: Foundation.NSURL.BookmarkResolutionOptions);
    /**
     * In an app that has adopted App Sandbox, makes the resource pointed to by a security-scoped URL available to the app.
     */
    startAccessingSecurityScopedResource(): Swift.Bool;
    /**
     * In an app that adopts App Sandbox, revokes access to the resource pointed to by a security-scoped URL.
     */
    stopAccessingSecurityScopedResource(): void;
    /**
     * Initializes a newly created NSURL with a specified scheme, host, and path.
     */
    constructor();
    /**
     * Returns the value of the resource property for the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    getPromisedItemResourceValue(param1: Swift.AutoreleasingUnsafeMutablePointer, forKey: Foundation.URLResourceKey): void;
    /**
     * Returns the resource values for the properties identified by specified array of keys.
     * @paramLabel forKeys
     */
    promisedItemResourceValues(forKeys: Foundation.URLResourceKey[]): ;
    /**
     * Returns whether the promised item can be reached.
     * @paramLabel _
     */
    checkPromisedItemIsReachableAndReturnError(param1: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * Returns a new URL object initialized with a C string representing a local file system path.
     * @paramLabel withPathComponents
     */
    static fileURL(withPathComponents: Swift.String[]): Foundation.URL;
    /**
     * An array containing the  path components. (read-only)
     */
    pathComponents: Swift.String[]
    /**
     * The last path component. (read-only)
     */
    lastPathComponent: Swift.String
    /**
     * The path extension. (read-only)
     */
    pathExtension: Swift.String
    /**
     * Returns a URL by appending the specified path component with the file extension for a uniform type identifier.
     * @paramLabel _
     */
    appendingPathComponent(param1: Swift.String): Foundation.URL;
    /**
     * Returns a URL by appending the specified path component with the file extension for a uniform type identifier.
     * @paramLabel _
     * @paramLabel isDirectory
     */
    appendingPathComponent(param1: Swift.String, isDirectory: Swift.Bool): Foundation.URL;
    /**
     * A URL you create by removing the last path component from the receiver. (read-only)
     */
    deletingLastPathComponent: Foundation.URL
    /**
     * Returns a URL by appending the path extension for a uniform type identifier.
     * @paramLabel _
     */
    appendingPathExtension(param1: Swift.String): Foundation.URL;
    /**
     * A URL you create by removing the path extension from the receiver, if any. (read-only)
     */
    deletingPathExtension: Foundation.URL
    /**
     * A URL that points to the same resource as the original URL using an absolute path. (read-only)
     */
    standardizingPath: Foundation.URL
    /**
     * A URL that points to the same resource as the receiver and includes no symbolic links. (read-only)
     */
    resolvingSymlinksInPath: Foundation.URL
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}