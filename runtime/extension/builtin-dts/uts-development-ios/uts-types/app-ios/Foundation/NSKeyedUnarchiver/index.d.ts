import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A decoder that restores data from an archive referenced by keys.
 */
export class NSKeyedUnarchiver extends Foundation.NSCoder{
    /**
     * Initializes an archiver to decode data from the specified location.
     * @paramLabel forReadingFrom
     */
    constructor(forReadingFrom: Foundation.Data);
    /**
     * Decodes a previously-archived object graph, returning the root object as one of the specified classes.
     * @paramLabel ofClasses
     * @paramLabel from
     */
    static unarchivedObject(ofClasses: Swift.Set<Swift.AnyHashable>, from: Foundation.Data): any;
    /**
     * Initializes an archiver to decode data from the specified location.
     */
    constructor();
    /**
     * Initializes an archiver to decode data from the specified location.
     * @paramLabel forReadingWith
     */
    constructor(forReadingWith: Foundation.Data);
    /**
     * Decodes and returns the object graph previously encoded by 
 written to the file at a given path.
     * @paramLabel with
     */
    static unarchiveObject(_with: Foundation.Data): any;
    /**
     * Decodes and returns the object graph previously encoded by 
 written to the file at a given path.
     * @paramLabel withFile
     */
    static unarchiveObject(withFile: Swift.String): any;
    /**
     * The receiver’s delegate.
     */
    delegate: Foundation.NSKeyedUnarchiverDelegate
    /**
     * Tells the receiver that you are finished decoding objects.
     */
    finishDecoding(): void;
    /**
     * Sets a translation mapping on this unarchiver to decode objects encoded with a given class name as instances of a given class instead.
     * @paramLabel _
     * @paramLabel forClassName
     */
    static setClass(param1: Swift.AnyObject.Type, forClassName: Swift.String): void;
    /**
     * Sets a translation mapping on this unarchiver to decode objects encoded with a given class name as instances of a given class instead.
     * @paramLabel _
     * @paramLabel forClassName
     */
    setClass(param1: Swift.AnyObject.Type, forClassName: Swift.String): void;
    /**
     * @paramLabel forClassName
     */
    static class(forClassName: Swift.String): Swift.AnyObject.Type;
    /**
     * @paramLabel forClassName
     */
    class(forClassName: Swift.String): Swift.AnyObject.Type;
    /**
     * Returns a Boolean value that indicates whether the archive contains a value for a given key within the current decoding scope.
     * @paramLabel forKey
     */
    containsValue(forKey: Swift.String): Swift.Bool;
    /**
     * Decodes and returns an object associated with a given key.
     * @paramLabel forKey
     */
    decodeObject(forKey: Swift.String): any;
    /**
     * Decodes a Boolean value associated with a given key.
     * @paramLabel forKey
     */
    decodeBool(forKey: Swift.String): Swift.Bool;
    /**
     * Decodes a 32-bit integer value associated with a given key.
     * @paramLabel forKey
     */
    decodeInt32(forKey: Swift.String): Swift.Int32;
    /**
     * Decodes a 64-bit integer value associated with a given key.
     * @paramLabel forKey
     */
    decodeInt64(forKey: Swift.String): Swift.Int64;
    /**
     * Decodes a single-precision floating-point value associated with a given key.
     * @paramLabel forKey
     */
    decodeFloat(forKey: Swift.String): Swift.Float;
    /**
     * Decodes a double-precision floating-point value associated with a given key.
     * @paramLabel forKey
     */
    decodeDouble(forKey: Swift.String): Swift.Double;
    /**
     * Decodes a stream of bytes associated with a given key.
     * @paramLabel forKey
     * @paramLabel returnedLength
     */
    decodeBytes(forKey: Swift.String, returnedLength: Swift.UnsafeMutablePointer<Swift.Int>): Swift.UnsafePointer<Swift.UInt8>;
    /**
     * Indicates whether the receiver requires all unarchived classes to conform to 
.
     */
    requiresSecureCoding: Swift.Bool
    /**
     * The action to take when this unarchiver fails to decode an entry.
     */
    decodingFailurePolicy: Foundation.NSCoder.DecodingFailurePolicy
    /**
     * Decodes a previously-archived object graph, and returns the root object.
     * @paramLabel _
     */
    static unarchiveTopLevelObjectWithData(param1: Foundation.Data): any;
    /**
     * Decodes a previously-archived object graph, returning the root object as one of the specified classes.
     * @paramLabel ofClass
     * @paramLabel from
     */
    static unarchivedObject<DecodedObjectType>(ofClass: DecodedObjectType, from: Foundation.Data): DecodedObjectType;
    /**
     * Decodes a previously-archived object graph, returning the root object as one of the specified classes.
     * @paramLabel ofClasses
     * @paramLabel from
     */
    static unarchivedObject(ofClasses: Swift.AnyObject.Type[], from: Foundation.Data): any;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeDecodable<T>(param1: T, forKey: Swift.String): T;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeTopLevelDecodable<T>(param1: T, forKey: Swift.String): T;
    /**
     * @paramLabel ofClass
     * @paramLabel from
     */
    static unarchivedArrayOfObjects<DecodedObject>(ofClass: DecodedObject, from: Foundation.Data): DecodedObject[];
    /**
     * @paramLabel ofClasses
     * @paramLabel from
     */
    static unarchivedArrayOfObjects(ofClasses: Swift.AnyObject.Type[], from: Foundation.Data): any[];
    /**
     * @paramLabel ofKeyClass
     * @paramLabel objectClass
     * @paramLabel from
     */
    static unarchivedDictionary<DecodedKey, DecodedObject>(ofKeyClass: DecodedKey, objectClass: DecodedObject, from: Foundation.Data): ;
    /**
     * @paramLabel keysOfClasses
     * @paramLabel objectsOfClasses
     * @paramLabel from
     */
    static unarchivedDictionary(keysOfClasses: Swift.AnyObject.Type[], objectsOfClasses: Swift.AnyObject.Type[], from: Foundation.Data): ;
}