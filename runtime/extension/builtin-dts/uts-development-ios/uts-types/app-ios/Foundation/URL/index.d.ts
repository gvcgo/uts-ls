export * from "./AsyncBytes"
export * from "./FormatStyle"
export * from "./DirectoryHint"
export * from "./ParseStrategy"

import * as F from 'F';
import * as T from 'T';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A value that identifies the location of a resource, such as an item on a remote server or the path to a local file.
 */
export class URL{
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel string
     * @paramLabel relativeTo
     */
    constructor(_string: Swift.String, relativeTo: Foundation.URL);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel fileURLWithPath
     * @paramLabel isDirectory
     * @paramLabel relativeTo
     */
    constructor(fileURLWithPath: Swift.String, isDirectory: Swift.Bool, relativeTo: Foundation.URL);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel fileURLWithPath
     * @paramLabel relativeTo
     */
    constructor(fileURLWithPath: Swift.String, relativeTo: Foundation.URL);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel fileURLWithPath
     * @paramLabel isDirectory
     */
    constructor(fileURLWithPath: Swift.String, isDirectory: Swift.Bool);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel fileURLWithPath
     */
    constructor(fileURLWithPath: Swift.String);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel dataRepresentation
     * @paramLabel relativeTo
     * @paramLabel isAbsolute
     */
    constructor(dataRepresentation: Foundation.Data, relativeTo: Foundation.URL, isAbsolute: Swift.Bool);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel resolvingBookmarkData
     * @paramLabel options
     * @paramLabel relativeTo
     * @paramLabel bookmarkDataIsStale
     */
    constructor(resolvingBookmarkData: Foundation.Data, options: Foundation.NSURL.BookmarkResolutionOptions, relativeTo: Foundation.URL, bookmarkDataIsStale: Swift.Bool);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel resolvingAliasFileAt
     * @paramLabel options
     */
    constructor(resolvingAliasFileAt: Foundation.URL, options: Foundation.NSURL.BookmarkResolutionOptions);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel fileURLWithFileSystemRepresentation
     * @paramLabel isDirectory
     * @paramLabel relativeTo
     */
    constructor(fileURLWithFileSystemRepresentation: Swift.UnsafePointer<Swift.Int8>, isDirectory: Swift.Bool, relativeTo: Foundation.URL);
    /**
     * Hashes the essential components of this URL by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The data representation of the URL’s relativeString.
     */
    dataRepresentation: Foundation.Data
    /**
     * The absolute string for the URL.
     */
    absoluteString: Swift.String
    /**
     * The relative portion of a URL.
     */
    relativeString: Swift.String
    /**
     * The base URL.
     */
    baseURL: Foundation.URL
    /**
     * The absolute URL.
     */
    absoluteURL: Foundation.URL
    /**
     * The scheme of the URL.
     */
    scheme: Swift.String
    /**
     * A Boolean that is true if the scheme is 
.
     */
    isFileURL: Swift.Bool
    /**
     * The host component of a URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise nil.
     */
    host: Swift.String
    /**
     * @paramLabel percentEncoded
     */
    host(percentEncoded: Swift.Bool): Swift.String;
    /**
     * The port component of the URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise nil.
     */
    port: Swift.Int
    /**
     * The user component of the URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise nil.
     */
    user: Swift.String
    /**
     * @paramLabel percentEncoded
     */
    user(percentEncoded: Swift.Bool): Swift.String;
    /**
     * The password component of the URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise nil.
     */
    password: Swift.String
    /**
     * @paramLabel percentEncoded
     */
    password(percentEncoded: Swift.Bool): Swift.String;
    /**
     * The path component of the URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise an empty string.
     */
    path: Swift.String
    /**
     * @paramLabel percentEncoded
     */
    path(percentEncoded: Swift.Bool): Swift.String;
    /**
     * The relative path of the URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise nil.
     */
    relativePath: Swift.String
    /**
     * The fragment component of the URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise nil.
     */
    fragment: Swift.String
    /**
     * @paramLabel percentEncoded
     */
    fragment(percentEncoded: Swift.Bool): Swift.String;
    /**
     * The query of the URL if the URL conforms to RFC 1808 (the most common form of URL), otherwise nil.
     */
    query: Swift.String
    /**
     * @paramLabel percentEncoded
     */
    query(percentEncoded: Swift.Bool): Swift.String;
    /**
     * A Boolean that is true if the URL path represents a directory.
     */
    hasDirectoryPath: Swift.Bool
    /**
     * @paramLabel _
     */
    withUnsafeFileSystemRepresentation<ResultType>(param1: (param0: (Swift.UnsafePointer<Swift.Int8>))=> ResultType): ResultType;
    /**
     * The path components of the URL, or an empty array if the path is an empty string.
     */
    pathComponents: Swift.String[]
    /**
     * The last path component of the URL, or an empty string if the path is an empty string.
     */
    lastPathComponent: Swift.String
    /**
     * The path extension of the URL, or an empty string if the path is an empty string.
     */
    pathExtension: Swift.String
    /**
     * Returns a URL by appending the specified path component that conforms to a uniform type identifier.
     * @paramLabel _
     * @paramLabel isDirectory
     */
    appendingPathComponent(param1: Swift.String, isDirectory: Swift.Bool): Foundation.URL;
    /**
     * Returns a URL by appending the specified path component that conforms to a uniform type identifier.
     * @paramLabel _
     */
    appendingPathComponent(param1: Swift.String): Foundation.URL;
    /**
     * Returns a URL constructed by removing the last path component of self.
     */
    deletingLastPathComponent(): Foundation.URL;
    /**
     * Returns a URL by appending the preferred path extension for the type you specify to the URL’s last path component.
     * @paramLabel _
     */
    appendingPathExtension(param1: Swift.String): Foundation.URL;
    /**
     * Returns a URL constructed by removing any path extension.
     */
    deletingPathExtension(): Foundation.URL;
    /**
     * Appends a path component to the URL that conforms to a uniform type identifier.
     * @paramLabel _
     * @paramLabel isDirectory
     */
    appendPathComponent(param1: Swift.String, isDirectory: Swift.Bool): void;
    /**
     * Appends a path component to the URL that conforms to a uniform type identifier.
     * @paramLabel _
     */
    appendPathComponent(param1: Swift.String): void;
    /**
     * Appends the preferred path extension for the type you specify.
     * @paramLabel _
     */
    appendPathExtension(param1: Swift.String): void;
    /**
     * Returns a URL constructed by removing the last path component of self.
     */
    deleteLastPathComponent(): void;
    /**
     * Returns a URL constructed by removing any path extension.
     */
    deletePathExtension(): void;
    /**
     * A version of the URL with any instances of “..” or “.” removed from its path.
     */
    standardized: Foundation.URL
    /**
     * Standardizes the path of a file URL.
     */
    standardize(): void;
    /**
     * A standardized version of the path of a file URL.
     */
    standardizedFileURL: Foundation.URL
    /**
     * Resolves any symlinks in the path of a file URL.
     */
    resolvingSymlinksInPath(): Foundation.URL;
    /**
     * Resolves any symlinks in the path of a file URL.
     */
    resolveSymlinksInPath(): void;
    /**
     * Returns whether the URL’s resource exists and is reachable.
     */
    checkResourceIsReachable(): Swift.Bool;
    /**
     * Returns whether the promised item URL’s resource exists and is reachable.
     */
    checkPromisedItemIsReachable(): Swift.Bool;
    /**
     * Sets the resource value identified by a given resource key.
     * @paramLabel _
     */
    setResourceValues(param1: Foundation.URLResourceValues): void;
    /**
     * Returns the resource values for properties identified by a specified array of keys contained in specified bookmark data.
     * @paramLabel forKeys
     */
    resourceValues(forKeys: Swift.Set<Foundation.URLResourceKey>): Foundation.URLResourceValues;
    /**
     * Sets a temporary resource value on the URL object.
     * @paramLabel _
     * @paramLabel forKey
     */
    setTemporaryResourceValue(param1: any, forKey: Foundation.URLResourceKey): void;
    /**
     * Removes all cached resource values and all temporary resource values from the URL object.
     */
    removeAllCachedResourceValues(): void;
    /**
     * Removes the cached resource value identified by a given resource value key from the URL object.
     * @paramLabel forKey
     */
    removeCachedResourceValue(forKey: Foundation.URLResourceKey): void;
    /**
     * Gets resource values from URLs of ‘promised’ items.
     * @paramLabel forKeys
     */
    promisedItemResourceValues(forKeys: Swift.Set<Foundation.URLResourceKey>): Foundation.URLResourceValues;
    /**
     * Initializes and returns bookmark data derived from an alias file pointed to by a specified URL. 
     * @paramLabel options
     * @paramLabel includingResourceValuesForKeys
     * @paramLabel relativeTo
     */
    bookmarkData(options: Foundation.NSURL.BookmarkCreationOptions, includingResourceValuesForKeys: Swift.Set<Foundation.URLResourceKey>, relativeTo: Foundation.URL): Foundation.Data;
    /**
     * Returns the resource values for properties identified by a specified array of keys contained in specified bookmark data.
     * @paramLabel forKeys
     * @paramLabel fromBookmarkData
     */
    static resourceValues(forKeys: Swift.Set<Foundation.URLResourceKey>, fromBookmarkData: Foundation.Data): Foundation.URLResourceValues;
    /**
     * Creates an alias file on disk at a specified location with specified bookmark data. 
     * @paramLabel _
     * @paramLabel to
     */
    static writeBookmarkData(param1: Foundation.Data, to: Foundation.URL): void;
    /**
     * Initializes and returns bookmark data derived from an alias file pointed to by a specified URL. 
     * @paramLabel withContentsOf
     */
    static bookmarkData(withContentsOf: Foundation.URL): Foundation.Data;
    /**
     * Given a url created by resolving a bookmark data created with security scope, make the resource referenced by the url accessible to the process.
     */
    startAccessingSecurityScopedResource(): Swift.Bool;
    /**
     * Revokes the access granted to the url by a prior successful call to the complementary start function.
     */
    stopAccessingSecurityScopedResource(): void;
    /**
     * The computed hash value for the URL.
     */
    hashValue: Swift.Int
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel _
     * @paramLabel strategy
     */
    constructor<T>(param1: T.ParseInput, strategy: T);
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel filePath
     * @paramLabel directoryHint
     * @paramLabel relativeTo
     */
    constructor(filePath: Swift.String, directoryHint: Foundation.URL.DirectoryHint, relativeTo: Foundation.URL);
    /**
     * @paramLabel path
     * @paramLabel directoryHint
     */
    appending<S>(path: S, directoryHint: Foundation.URL.DirectoryHint): Foundation.URL;
    /**
     * @paramLabel path
     * @paramLabel directoryHint
     */
    append<S>(path: S, directoryHint: Foundation.URL.DirectoryHint): void;
    /**
     * @paramLabel component
     * @paramLabel directoryHint
     */
    appending<S>(component: S, directoryHint: Foundation.URL.DirectoryHint): Foundation.URL;
    /**
     * @paramLabel component
     * @paramLabel directoryHint
     */
    append<S>(component: S, directoryHint: Foundation.URL.DirectoryHint): void;
    /**
     * @paramLabel queryItems
     */
    appending(queryItems: Foundation.URLQueryItem[]): Foundation.URL;
    /**
     * @paramLabel queryItems
     */
    append(queryItems: Foundation.URLQueryItem[]): void;
    /**
     * @paramLabel components
     * @paramLabel directoryHint
     */
    appending<S>(components: S[], directoryHint: Foundation.URL.DirectoryHint): Foundation.URL;
    /**
     * @paramLabel components
     * @paramLabel directoryHint
     */
    append<S>(components: S[], directoryHint: Foundation.URL.DirectoryHint): void;
    static currentDirectory(): Foundation.URL;
    static homeDirectory: Foundation.URL
    static temporaryDirectory: Foundation.URL
    static cachesDirectory: Foundation.URL
    static applicationDirectory: Foundation.URL
    static libraryDirectory: Foundation.URL
    static userDirectory: Foundation.URL
    static documentsDirectory: Foundation.URL
    static desktopDirectory: Foundation.URL
    static applicationSupportDirectory: Foundation.URL
    static downloadsDirectory: Foundation.URL
    static moviesDirectory: Foundation.URL
    static musicDirectory: Foundation.URL
    static picturesDirectory: Foundation.URL
    static sharedPublicDirectory: Foundation.URL
    static trashDirectory: Foundation.URL
    /**
     * @paramLabel forUser
     */
    static homeDirectory(forUser: Swift.String): Foundation.URL;
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel for
     * @paramLabel in
     * @paramLabel appropriateFor
     * @paramLabel create
     */
    constructor(_for: Foundation.FileManager.SearchPathDirectory, _in: Foundation.FileManager.SearchPathDomainMask, appropriateFor: Foundation.URL, create: Swift.Bool);
    /**
     * A textual description of the URL.
     */
    description: Swift.String
    /**
     * A textual description of the URL suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A playground quicklook for the URL.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the URL for later decoding.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel fileReferenceLiteralResourceName
     */
    constructor(fileReferenceLiteralResourceName: Swift.String);
    /**
     * @paramLabel _
     */
    formatted<F>(param1: F): F.FormatOutput;
    formatted(): Swift.String;
    /**
     * The URL’s resource data, as an asynchronous sequence of bytes.
     */
    resourceBytes: Foundation.URL.AsyncBytes
    /**
     * The URL’s resource data, as an asynchronous sequence of lines of text.
     */
    lines: Foundation.AsyncLineSequence<Foundation.URL.AsyncBytes>
    /**
     * Initializes a newly created URL using the contents of the given data, relative to a base URL.
     * @paramLabel resource
     */
    constructor(resource: Foundation.URLResource);
}