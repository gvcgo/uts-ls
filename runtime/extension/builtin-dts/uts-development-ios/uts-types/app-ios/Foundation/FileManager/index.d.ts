export * from "./SearchPathDomainMask"
export * from "./SearchPathDirectory"
export * from "./URLRelationship"
export * from "./ItemReplacementOptions"
export * from "./DirectoryEnumerationOptions"
export * from "./VolumeEnumerationOptions"
export * from "./DirectoryEnumerator"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A convenient interface to the contents of the file system, and the primary means of interacting with it.
 */
export class FileManager extends ObjectiveC.NSObject{
    /**
     * The shared file manager object for the process.
     */
    static default: Foundation.FileManager
    /**
     * Returns an array of URLs that identify the mounted volumes available on the device.
     * @paramLabel includingResourceValuesForKeys
     * @paramLabel options
     */
    mountedVolumeURLs(includingResourceValuesForKeys: Foundation.URLResourceKey[], options: Foundation.FileManager.VolumeEnumerationOptions): Foundation.URL[];
    /**
     * Performs a shallow search of the specified directory and returns the paths of any contained items.
     * @paramLabel at
     * @paramLabel includingPropertiesForKeys
     * @paramLabel options
     */
    contentsOfDirectory(at: Foundation.URL, includingPropertiesForKeys: Foundation.URLResourceKey[], options: Foundation.FileManager.DirectoryEnumerationOptions): Foundation.URL[];
    /**
     * Returns an array of URLs for the specified common directory in the requested domains.
     * @paramLabel for
     * @paramLabel in
     */
    urls(_for: Foundation.FileManager.SearchPathDirectory, _in: Foundation.FileManager.SearchPathDomainMask): Foundation.URL[];
    /**
     * Returns a URL that can be emailed to users to allow them to download a copy of a flat file item from iCloud.
     * @paramLabel for
     * @paramLabel in
     * @paramLabel appropriateFor
     * @paramLabel create
     */
    url(_for: Foundation.FileManager.SearchPathDirectory, _in: Foundation.FileManager.SearchPathDomainMask, appropriateFor: Foundation.URL, create: Swift.Bool): Foundation.URL;
    /**
     * Determines the type of relationship that exists between a system directory and the specified item. 
     * @paramLabel _
     * @paramLabel ofDirectoryAt
     * @paramLabel toItemAt
     */
    getRelationship(param1: Swift.UnsafeMutablePointer<Foundation.FileManager.URLRelationship>, ofDirectoryAt: Foundation.URL, toItemAt: Foundation.URL): void;
    /**
     * Determines the type of relationship that exists between a system directory and the specified item. 
     * @paramLabel _
     * @paramLabel of
     * @paramLabel in
     * @paramLabel toItemAt
     */
    getRelationship(param1: Swift.UnsafeMutablePointer<Foundation.FileManager.URLRelationship>, of: Foundation.FileManager.SearchPathDirectory, _in: Foundation.FileManager.SearchPathDomainMask, toItemAt: Foundation.URL): void;
    /**
     * Creates a directory (without contents) at a given path with given attributes.
     * @paramLabel at
     * @paramLabel withIntermediateDirectories
     * @paramLabel attributes
     */
    createDirectory(at: Foundation.URL, withIntermediateDirectories: Swift.Bool, attributes: ): void;
    /**
     * Creates a symbolic link identified by a given path that refers to a given location.
     * @paramLabel at
     * @paramLabel withDestinationURL
     */
    createSymbolicLink(at: Foundation.URL, withDestinationURL: Foundation.URL): void;
    /**
     * The delegate of the file manager object.
     */
    delegate: Foundation.FileManagerDelegate
    /**
     * Sets the attributes of the specified file or directory.
     * @paramLabel _
     * @paramLabel ofItemAtPath
     */
    setAttributes(param1: , ofItemAtPath: Swift.String): void;
    /**
     * Creates a directory (without contents) at a given path with given attributes.
     * @paramLabel atPath
     * @paramLabel withIntermediateDirectories
     * @paramLabel attributes
     */
    createDirectory(atPath: Swift.String, withIntermediateDirectories: Swift.Bool, attributes: ): void;
    /**
     * Performs a shallow search of the specified directory and returns the paths of any contained items.
     * @paramLabel atPath
     */
    contentsOfDirectory(atPath: Swift.String): Swift.String[];
    /**
     * Performs a deep enumeration of the specified directory and returns the paths of all of the contained subdirectories. 
     * @paramLabel atPath
     */
    subpathsOfDirectory(atPath: Swift.String): Swift.String[];
    /**
     * Returns the attributes of the item at a given path.
     * @paramLabel atPath
     */
    attributesOfItem(atPath: Swift.String): ;
    /**
     * Returns a dictionary that describes the attributes of the mounted file system on which a given path resides.
     * @paramLabel forPath
     */
    attributesOfFileSystem(forPath: Swift.String): ;
    /**
     * Creates a symbolic link identified by a given path that refers to a given location.
     * @paramLabel atPath
     * @paramLabel withDestinationPath
     */
    createSymbolicLink(atPath: Swift.String, withDestinationPath: Swift.String): void;
    /**
     * Returns the path of the item pointed to by a symbolic link.
     * @paramLabel atPath
     */
    destinationOfSymbolicLink(atPath: Swift.String): Swift.String;
    /**
     * Copies the item at the specified path to a new location synchronously.
     * @paramLabel atPath
     * @paramLabel toPath
     */
    copyItem(atPath: Swift.String, toPath: Swift.String): void;
    /**
     * Moves the file or directory at the specified path to a new location synchronously.
     * @paramLabel atPath
     * @paramLabel toPath
     */
    moveItem(atPath: Swift.String, toPath: Swift.String): void;
    /**
     * Creates a hard link between the items at the specified paths.
     * @paramLabel atPath
     * @paramLabel toPath
     */
    linkItem(atPath: Swift.String, toPath: Swift.String): void;
    /**
     * Removes the file or directory at the specified path.
     * @paramLabel atPath
     */
    removeItem(atPath: Swift.String): void;
    /**
     * Copies the item at the specified path to a new location synchronously.
     * @paramLabel at
     * @paramLabel to
     */
    copyItem(at: Foundation.URL, to: Foundation.URL): void;
    /**
     * Moves the file or directory at the specified path to a new location synchronously.
     * @paramLabel at
     * @paramLabel to
     */
    moveItem(at: Foundation.URL, to: Foundation.URL): void;
    /**
     * Creates a hard link between the items at the specified paths.
     * @paramLabel at
     * @paramLabel to
     */
    linkItem(at: Foundation.URL, to: Foundation.URL): void;
    /**
     * Removes the file or directory at the specified path.
     * @paramLabel at
     */
    removeItem(at: Foundation.URL): void;
    /**
     * Moves an item to the trash.
     * @paramLabel at
     * @paramLabel resultingItemURL
     */
    trashItem(at: Foundation.URL, resultingItemURL: Swift.AutoreleasingUnsafeMutablePointer): void;
    /**
     * The path to the program’s current directory.
     */
    currentDirectoryPath: Swift.String
    /**
     * Changes the path of the current working directory to the specified path. 
     * @paramLabel _
     */
    changeCurrentDirectoryPath(param1: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a file or directory exists at a specified path.
     * @paramLabel atPath
     */
    fileExists(atPath: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a file or directory exists at a specified path.
     * @paramLabel atPath
     * @paramLabel isDirectory
     */
    fileExists(atPath: Swift.String, isDirectory: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the invoking object appears able to read a specified file. 
     * @paramLabel atPath
     */
    isReadableFile(atPath: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the invoking object appears able to write to a specified file.
     * @paramLabel atPath
     */
    isWritableFile(atPath: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the operating system appears able to execute a specified file.
     * @paramLabel atPath
     */
    isExecutableFile(atPath: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the invoking object appears able to delete a specified file.
     * @paramLabel atPath
     */
    isDeletableFile(atPath: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the files or directories in specified paths have the same contents.
     * @paramLabel atPath
     * @paramLabel andPath
     */
    contentsEqual(atPath: Swift.String, andPath: Swift.String): Swift.Bool;
    /**
     * Returns the display name of the file or directory at a specified path.
     * @paramLabel atPath
     */
    displayName(atPath: Swift.String): Swift.String;
    /**
     * Returns an array of strings representing the user-visible components of a given path.
     * @paramLabel forPath
     */
    componentsToDisplay(forPath: Swift.String): Swift.String[];
    /**
     * Returns a directory enumerator object that can be used to perform a deep enumeration of the directory at the specified path.
     * @paramLabel atPath
     */
    enumerator(atPath: Swift.String): Foundation.FileManager.DirectoryEnumerator;
    /**
     * Returns an array of strings identifying the paths for all items in the specified directory. 
     * @paramLabel atPath
     */
    subpaths(atPath: Swift.String): Swift.String[];
    /**
     * Returns the contents of the file at the specified path.
     * @paramLabel atPath
     */
    contents(atPath: Swift.String): Foundation.Data;
    /**
     * Creates a file with the specified content and attributes at the given location.
     * @paramLabel atPath
     * @paramLabel contents
     * @paramLabel attributes
     */
    createFile(atPath: Swift.String, contents: Foundation.Data, attributes: ): Swift.Bool;
    /**
     * Returns a C-string representation of a given path that properly encodes Unicode strings for use by the file system.
     * @paramLabel withPath
     */
    fileSystemRepresentation(withPath: Swift.String): Swift.UnsafePointer<Swift.Int8>;
    /**
     * Returns an 
 object whose contents are derived from the specified C-string path.
     * @paramLabel withFileSystemRepresentation
     * @paramLabel length
     */
    string(withFileSystemRepresentation: Swift.UnsafePointer<Swift.Int8>, length: Swift.Int): Swift.String;
    /**
     * Replaces the contents of the item at the specified URL in a manner that ensures no data loss occurs.
     * @paramLabel at
     * @paramLabel withItemAt
     * @paramLabel backupItemName
     * @paramLabel options
     * @paramLabel resultingItemURL
     */
    replaceItem(at: Foundation.URL, withItemAt: Foundation.URL, backupItemName: Swift.String, options: Foundation.FileManager.ItemReplacementOptions, resultingItemURL: Swift.AutoreleasingUnsafeMutablePointer): void;
    /**
     * Indicates whether the item at the specified URL should be stored in iCloud.
     * @paramLabel _
     * @paramLabel itemAt
     * @paramLabel destinationURL
     */
    setUbiquitous(param1: Swift.Bool, itemAt: Foundation.URL, destinationURL: Foundation.URL): void;
    /**
     * Returns a Boolean indicating whether the item is targeted for storage in iCloud.
     * @paramLabel at
     */
    isUbiquitousItem(at: Foundation.URL): Swift.Bool;
    /**
     * Starts downloading (if necessary) the specified item to the local system.
     * @paramLabel at
     */
    startDownloadingUbiquitousItem(at: Foundation.URL): void;
    /**
     * Removes the local copy of the specified item that’s stored in iCloud.
     * @paramLabel at
     */
    evictUbiquitousItem(at: Foundation.URL): void;
    /**
     * Returns a URL that can be emailed to users to allow them to download a copy of a flat file item from iCloud.
     * @paramLabel forUbiquityContainerIdentifier
     */
    url(forUbiquityContainerIdentifier: Swift.String): Foundation.URL;
    /**
     * Returns a URL that can be emailed to users to allow them to download a copy of a flat file item from iCloud.
     * @paramLabel forPublishingUbiquitousItemAt
     * @paramLabel expiration
     */
    url(forPublishingUbiquitousItemAt: Foundation.URL, expiration: Swift.AutoreleasingUnsafeMutablePointer): Foundation.URL;
    /**
     * An opaque token that represents the current user’s iCloud Drive Documents identity.
     */
    ubiquityIdentityToken: Foundation.NSCoding
    /**
     * Returns the services provided by the File Provider extension that manages the item at the given URL.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    getFileProviderServicesForItem(at: Foundation.URL, completionHandler: (param0: [, Error])=> void): void;
    /**
     * @paramLabel at
     */
    fileProviderServicesForItem(at: Foundation.URL): ;
    /**
     * Returns the container directory associated with the specified security application group identifier.
     * @paramLabel forSecurityApplicationGroupIdentifier
     */
    containerURL(forSecurityApplicationGroupIdentifier: Swift.String): Foundation.URL;
    /**
     * Initializes a file manager object that is authorized to perform privileged file system operations.
     */
    constructor();
    /**
     * The temporary directory for the current user.
     */
    temporaryDirectory: Foundation.URL
    /**
     * Replaces the contents of the item at the specified URL in a manner that ensures no data loss occurs.
     * @paramLabel originalItemURL
     * @paramLabel withItemAtURL
     * @paramLabel backupItemName
     * @paramLabel options
     */
    replaceItemAtURL(originalItemURL: Foundation.NSURL, withItemAtURL: Foundation.NSURL, backupItemName: Swift.String, options: Foundation.FileManager.ItemReplacementOptions): Foundation.NSURL;
    /**
     * Replaces the contents of the item at the specified URL in a manner that ensures no data loss occurs.
     * @paramLabel _
     * @paramLabel withItemAt
     * @paramLabel backupItemName
     * @paramLabel options
     */
    replaceItemAt(param1: Foundation.URL, withItemAt: Foundation.URL, backupItemName: Swift.String, options: Foundation.FileManager.ItemReplacementOptions): Foundation.URL;
    /**
     * Returns a directory enumerator object that can be used to perform a deep enumeration of the directory at the specified path.
     * @paramLabel at
     * @paramLabel includingPropertiesForKeys
     * @paramLabel options
     * @paramLabel errorHandler
     */
    enumerator(at: Foundation.URL, includingPropertiesForKeys: Foundation.URLResourceKey[], options: Foundation.FileManager.DirectoryEnumerationOptions, errorHandler: (param0: [Foundation.URL, Error])=> Swift.Bool): Foundation.FileManager.DirectoryEnumerator;
}