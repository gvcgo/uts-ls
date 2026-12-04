export * from "./Iterator"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object representing a static collection of key-value pairs, for use instead of a 
 constant in cases that require reference semantics.
 */
export class NSDictionary extends ObjectiveC.NSObject{
    /**
     * The number of entries in the dictionary.
     */
    count: Swift.Int
    /**
     * Returns the value associated with a given key.
     * @paramLabel forKey
     */
    object(forKey: any): any;
    /**
     * Provides an enumerator to access the keys in the dictionary.
     */
    keyEnumerator(): Foundation.NSEnumerator;
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     */
    constructor();
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel objects
     * @paramLabel forKeys
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, forKeys: Swift.UnsafePointer<Foundation.NSCopying>, count: Swift.Int);
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A new array containing the dictionary’s keys, or an empty array if the dictionary has no entries.
     */
    allKeys: any[]
    /**
     * Returns a new array containing the keys corresponding to all occurrences of a given object in the dictionary.
     * @paramLabel for
     */
    allKeys(_for: any): any[];
    /**
     * A new array containing the dictionary’s values, or an empty array if the dictionary has no entries.
     */
    allValues: any[]
    /**
     * A string that represents the contents of the dictionary, formatted as a property list.
     */
    description: Swift.String
    /**
     * A string that represents the contents of the dictionary, formatted in 
 file format.
     */
    descriptionInStringsFileFormat: Swift.String
    /**
     * Returns a string object that represents the contents of the dictionary, formatted as a property list.
     * @paramLabel withLocale
     */
    description(withLocale: any): Swift.String;
    /**
     * Returns a string object that represents the contents of the dictionary, formatted as a property list.
     * @paramLabel withLocale
     * @paramLabel indent
     */
    description(withLocale: any, indent: Swift.Int): Swift.String;
    /**
     * Returns a Boolean value that indicates whether the contents of the receiving dictionary are equal to the contents of another given dictionary.
     * @paramLabel to
     */
    isEqual(to: ): Swift.Bool;
    /**
     * Returns an enumerator object that lets you access each value in the dictionary.
     */
    objectEnumerator(): Foundation.NSEnumerator;
    /**
     * Returns as a static array the set of objects from the dictionary that corresponds to the specified keys.
     * @paramLabel forKeys
     * @paramLabel notFoundMarker
     */
    objects(forKeys: any[], notFoundMarker: any): any[];
    /**
     * Writes a property list representation of the contents of the dictionary to a given path.
     * @paramLabel to
     */
    write(to: Foundation.URL): void;
    /**
     * Returns an array of the dictionary’s keys, in the order they would be in if the dictionary were sorted by its values using a given comparator block and a specified set of options. 
     * @paramLabel using
     */
    keysSortedByValue(using: ObjectiveC.Selector): any[];
    /**
     * Applies a given block object to the entries of the dictionary, with options specifying how the enumeration is performed.
     * @paramLabel _
     */
    enumerateKeysAndObjects(param1: (param0: [any, any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Applies a given block object to the entries of the dictionary, with options specifying how the enumeration is performed.
     * @paramLabel options
     * @paramLabel using
     */
    enumerateKeysAndObjects(options: Foundation.NSEnumerationOptions, using: (param0: [any, any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns an array of the dictionary’s keys, in the order they would be in if the dictionary were sorted by its values using a given comparator block and a specified set of options. 
     * @paramLabel comparator
     */
    keysSortedByValue(comparator: (param0: [any, any])=> Foundation.ComparisonResult): any[];
    /**
     * Returns an array of the dictionary’s keys, in the order they would be in if the dictionary were sorted by its values using a given comparator block and a specified set of options. 
     * @paramLabel options
     * @paramLabel usingComparator
     */
    keysSortedByValue(options: Foundation.NSSortOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): any[];
    /**
     * Returns the set of keys whose corresponding value satisfies a constraint described by a block object.
     * @paramLabel passingTest
     */
    keysOfEntries(passingTest: (param0: [any, any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Set<Swift.AnyHashable>;
    /**
     * Returns the set of keys whose corresponding value satisfies a constraint described by a block object.
     * @paramLabel options
     * @paramLabel passingTest
     */
    keysOfEntries(options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Set<Swift.AnyHashable>;
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Writes a property list representation of the contents of the dictionary to a given path.
     * @paramLabel toFile
     * @paramLabel atomically
     */
    write(toFile: Swift.String, atomically: Swift.Bool): Swift.Bool;
    /**
     * Writes a property list representation of the contents of the dictionary to a given path.
     * @paramLabel to
     * @paramLabel atomically
     */
    write(to: Foundation.URL, atomically: Swift.Bool): Swift.Bool;
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel object
     * @paramLabel forKey
     */
    constructor(object: any, forKey: Foundation.NSCopying);
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel dictionary
     * @paramLabel copyItems
     */
    constructor(dictionary: , copyItems: Swift.Bool);
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel objects
     * @paramLabel forKeys
     */
    constructor(objects: any[], forKeys: Foundation.NSCopying[]);
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel contentsOf
     * @paramLabel error
     */
    constructor(contentsOf: Foundation.URL, error: void);
    /**
     * Creates a shared key set object for the specified keys.
     * @paramLabel forKeys
     */
    static sharedKeySet(forKeys: Foundation.NSCopying[]): any;
    /**
     * Returns the file’s size, in bytes.
     */
    fileSize(): Swift.UInt64;
    /**
     * Returns file’s modification date.
     */
    fileModificationDate(): Foundation.Date;
    /**
     * Returns the file type.
     */
    fileType(): Swift.String;
    /**
     * Returns the file’s POSIX permissions.
     */
    filePosixPermissions(): Swift.Int;
    /**
     * Returns the file’s owner account name.
     */
    fileOwnerAccountName(): Swift.String;
    /**
     * Returns the file’s group owner account name.
     */
    fileGroupOwnerAccountName(): Swift.String;
    /**
     * Returns the filesystem number.
     */
    fileSystemNumber(): Swift.Int;
    /**
     * Returns the filesystem file number.
     */
    fileSystemFileNumber(): Swift.Int;
    /**
     * Returns a Boolean value indicating whether the file hides its extension.
     */
    fileExtensionHidden(): Swift.Bool;
    /**
     * Returns the file’s HFS creator code.
     */
    fileHFSCreatorCode(): Swift.UInt32;
    /**
     * Returns file’s HFS type code.
     */
    fileHFSTypeCode(): Swift.UInt32;
    /**
     * Returns a Boolean value indicating whether the file is immutable.
     */
    fileIsImmutable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the file is append only.
     */
    fileIsAppendOnly(): Swift.Bool;
    /**
     * Returns the file’s creation date.
     */
    fileCreationDate(): Foundation.Date;
    /**
     * Returns the file’s owner account ID.
     */
    fileOwnerAccountID(): Foundation.NSNumber;
    /**
     * Returns file’s group owner account ID.
     */
    fileGroupOwnerAccountID(): Foundation.NSNumber;
    /**
     * Returns the value associated with a given key.
     * @paramLabel forKey
     */
    value(forKey: Swift.String): any;
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel dictionaryLiteral
     */
    constructor(dictionaryLiteral: [any, any][]);
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator(): Foundation.NSDictionary.Iterator;
    underestimatedCount: Swift.Int
    /**
     * Creates a dictionary initialized from data in the provided unarchiver.
     * @paramLabel dictionary
     */
    constructor(dictionary: Foundation.NSDictionary);
    /**
     * A mirror that reflects the dictionary.
     */
    customMirror: Swift.Mirror
}