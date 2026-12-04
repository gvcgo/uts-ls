import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An encoder that stores an object’s data to an archive referenced by keys.
 */
export class NSKeyedArchiver extends Foundation.NSCoder{
    /**
     * Initializes an archiver to encode data into a given a mutable-data object.
     * @paramLabel requiringSecureCoding
     */
    constructor(requiringSecureCoding: Swift.Bool);
    /**
     * Returns a data object that contains the encoded form of the object graph formed by the given root object.
     * @paramLabel withRootObject
     * @paramLabel requiringSecureCoding
     */
    static archivedData(withRootObject: any, requiringSecureCoding: Swift.Bool): Foundation.Data;
    /**
     * Initializes an archiver to encode data into a given a mutable-data object.
     */
    constructor();
    /**
     * Initializes an archiver to encode data into a given a mutable-data object.
     * @paramLabel forWritingWith
     */
    constructor(forWritingWith: Foundation.NSMutableData);
    /**
     * Returns a data object that contains the encoded form of the object graph formed by the given root object.
     * @paramLabel withRootObject
     */
    static archivedData(withRootObject: any): Foundation.Data;
    /**
     * Archives an object graph rooted at a given object to a file at a given path.
     * @paramLabel _
     * @paramLabel toFile
     */
    static archiveRootObject(param1: any, toFile: Swift.String): Swift.Bool;
    /**
     * The archiver’s delegate.
     */
    delegate: Foundation.NSKeyedArchiverDelegate
    /**
     * The format in which the receiver encodes its data.
     */
    outputFormat: Foundation.PropertyListSerialization.PropertyListFormat
    /**
     * The encoded data for the archiver.
     */
    encodedData: Foundation.Data
    /**
     * Instructs the receiver to construct the final data stream.
     */
    finishEncoding(): void;
    /**
     * Sets a mapping for this archiver to encode instances of a given class with the provided name, rather than their real name.
     * @paramLabel _
     * @paramLabel for
     */
    static setClassName(param1: Swift.String, _for: Swift.AnyObject.Type): void;
    /**
     * Sets a mapping for this archiver to encode instances of a given class with the provided name, rather than their real name.
     * @paramLabel _
     * @paramLabel for
     */
    setClassName(param1: Swift.String, _for: Swift.AnyObject.Type): void;
    /**
     * Returns the class name with which this archiver encodes instances of a given class.
     * @paramLabel for
     */
    static className(_for: Swift.AnyObject.Type): Swift.String;
    /**
     * Returns the class name with which this archiver encodes instances of a given class.
     * @paramLabel for
     */
    className(_for: Swift.AnyObject.Type): Swift.String;
    /**
     * Encodes a given object and associates it with a given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: any, forKey: Swift.String): void;
    /**
     * Encodes a reference to a given object and associates it with a key only if it has been unconditionally encoded elsewhere in the archive.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeConditionalObject(param1: any, forKey: Swift.String): void;
    /**
     * Encodes a given object and associates it with a given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Bool, forKey: Swift.String): void;
    /**
     * Encodes a given object and associates it with a given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Int32, forKey: Swift.String): void;
    /**
     * Encodes a given object and associates it with a given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Int64, forKey: Swift.String): void;
    /**
     * Encodes a given object and associates it with a given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Float, forKey: Swift.String): void;
    /**
     * Encodes a given object and associates it with a given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Double, forKey: Swift.String): void;
    /**
     * Encodes a given number of bytes from a given C array of bytes and associates them with a key.
     * @paramLabel _
     * @paramLabel length
     * @paramLabel forKey
     */
    encodeBytes(param1: Swift.UnsafePointer<Swift.UInt8>, length: Swift.Int, forKey: Swift.String): void;
    /**
     * Indicates whether the archiver requires all archived classes to resist object substitution attacks.
     */
    requiresSecureCoding: Swift.Bool
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeEncodable<T>(param1: T, forKey: Swift.String): void;
}