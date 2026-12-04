export * from "./DecodingFailurePolicy"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class that serves as the basis for objects that enable archiving and distribution of other objects.
 */
export class NSCoder extends ObjectiveC.NSObject{
    /**
     * Encodes a value of the given type at the given address.
     * @paramLabel ofObjCType
     * @paramLabel at
     */
    encodeValue(ofObjCType: Swift.UnsafePointer<Swift.Int8>, at: Swift.UnsafeRawPointer): void;
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     */
    encode(param1: Foundation.Data): void;
    /**
     * Decodes and returns an 
 object that was previously encoded with 
. Subclasses must override this method.
     */
    decodeData(): Foundation.Data;
    /**
     * Decodes a single value of a known type from the specified data buffer.
     * @paramLabel ofObjCType
     * @paramLabel at
     * @paramLabel size
     */
    decodeValue(ofObjCType: Swift.UnsafePointer<Swift.Int8>, at: Swift.UnsafeMutableRawPointer, size: Swift.Int): void;
    /**
     * This method is present for historical reasons and is not used with keyed archivers.
     * @paramLabel forClassName
     */
    version(forClassName: Swift.String): Swift.Int;
    constructor();
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     */
    encode(param1: any): void;
    /**
     * An encoding method for subclasses to override to encode an interconnected group of objects, starting with the provided root object.
     * @paramLabel _
     */
    encodeRootObject(param1: any): void;
    /**
     * An encoding method for subclasses to override such that it creates a copy, rather than a proxy, when decoded.
     * @paramLabel _
     */
    encodeBycopyObject(param1: any): void;
    /**
     * An encoding method for subclasses to override such that it creates a proxy, rather than a copy, when decoded.
     * @paramLabel _
     */
    encodeByrefObject(param1: any): void;
    /**
     * An encoding method for subclasses to override to conditionally encode an object, preserving common references to it, only if it has been unconditionally encoded.
     * @paramLabel _
     */
    encodeConditionalObject(param1: any): void;
    /**
     * Encodes an array of the given Objective-C type, provided the number of items and a pointer.
     * @paramLabel ofObjCType
     * @paramLabel count
     * @paramLabel at
     */
    encodeArray(ofObjCType: Swift.UnsafePointer<Swift.Int8>, count: Swift.Int, at: Swift.UnsafeRawPointer): void;
    /**
     * Encodes a buffer of data, given its length and a pointer, and associates it with a string key.
     * @paramLabel _
     * @paramLabel length
     */
    encodeBytes(param1: Swift.UnsafeRawPointer, length: Swift.Int): void;
    /**
     * Decodes and returns a previously-encoded object that was previously encoded with 
 or 
 and associated with the string 
.
     */
    decodeObject(): any;
    /**
     * Decodes an array of 
 items, whose Objective-C type is given by 
.
     * @paramLabel ofObjCType
     * @paramLabel count
     * @paramLabel at
     */
    decodeArray(ofObjCType: Swift.UnsafePointer<Swift.Int8>, count: Swift.Int, at: Swift.UnsafeMutableRawPointer): void;
    /**
     * Decodes a buffer of data whose types are unspecified.
     * @paramLabel withReturnedLength
     */
    decodeBytes(withReturnedLength: Swift.UnsafeMutablePointer<Swift.Int>): Swift.UnsafeMutableRawPointer;
    /**
     * The system version in effect for the archive.
     */
    systemVersion: Swift.UInt32
    /**
     * A Boolean value that indicates whether the receiver supports keyed coding of objects.
     */
    allowsKeyedCoding: Swift.Bool
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: any, forKey: Swift.String): void;
    /**
     * An encoding method for subclasses to override to conditionally encode an object, preserving common references to it, only if it has been unconditionally encoded.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeConditionalObject(param1: any, forKey: Swift.String): void;
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Bool, forKey: Swift.String): void;
    /**
     * Encodes a C integer value and associates it with the string key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeCInt(param1: Swift.Int32, forKey: Swift.String): void;
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Int32, forKey: Swift.String): void;
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Int64, forKey: Swift.String): void;
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Float, forKey: Swift.String): void;
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Double, forKey: Swift.String): void;
    /**
     * Encodes a buffer of data, given its length and a pointer, and associates it with a string key.
     * @paramLabel _
     * @paramLabel length
     * @paramLabel forKey
     */
    encodeBytes(param1: Swift.UnsafePointer<Swift.UInt8>, length: Swift.Int, forKey: Swift.String): void;
    /**
     * Returns a Boolean value that indicates whether an encoded value is available for a string.
     * @paramLabel forKey
     */
    containsValue(forKey: Swift.String): Swift.Bool;
    /**
     * Decodes and returns a previously-encoded object that was previously encoded with 
 or 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeObject(forKey: Swift.String): any;
    /**
     * Decodes and returns a boolean value that was previously encoded with 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeBool(forKey: Swift.String): Swift.Bool;
    /**
     * Decodes and returns an int value that was previously encoded with 
, 
, 
, or 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeCInt(forKey: Swift.String): Swift.Int32;
    /**
     * Decodes and returns a 32-bit integer value that was previously encoded with 
, 
, 
, or 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeInt32(forKey: Swift.String): Swift.Int32;
    /**
     * Decodes and returns a 64-bit integer value that was previously encoded with 
, 
, 
, or 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeInt64(forKey: Swift.String): Swift.Int64;
    /**
     * Decodes and returns a float value that was previously encoded with 
 or 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeFloat(forKey: Swift.String): Swift.Float;
    /**
     * Decodes and returns a double value that was previously encoded with either 
 or 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeDouble(forKey: Swift.String): Swift.Double;
    /**
     * Decodes a buffer of data whose types are unspecified.
     * @paramLabel forKey
     * @paramLabel returnedLength
     */
    decodeBytes(forKey: Swift.String, returnedLength: Swift.UnsafeMutablePointer<Swift.Int>): Swift.UnsafePointer<Swift.UInt8>;
    /**
     * Encodes a given Core Media time mapping structure and associates it with a specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode(param1: Swift.Int, forKey: Swift.String): void;
    /**
     * Decodes and returns an NSInteger value that was previously encoded with 
, 
, 
, or 
 and associated with the string 
.
     * @paramLabel forKey
     */
    decodeInteger(forKey: Swift.String): Swift.Int;
    /**
     * Indicates whether the archiver requires all archived classes to resist object substitution attacks.
     */
    requiresSecureCoding: Swift.Bool
    /**
     * Returns a decoded property list for the specified key.
     * @paramLabel forKey
     */
    decodePropertyList(forKey: Swift.String): any;
    /**
     * The set of coded classes allowed for secure coding.
     */
    allowedClasses: Swift.Set<Swift.AnyHashable>
    /**
     * Signals to this coder that the decode operation has failed.
     * @paramLabel _
     */
    failWithError(param1: Error): void;
    /**
     * The action the coder should take when decoding fails.
     */
    decodingFailurePolicy: Foundation.NSCoder.DecodingFailurePolicy
    /**
     * An error in the top-level encode.
     */
    error: Error
    /**
     * Decodes a single value of a known type from the specified data buffer.
     * @paramLabel ofObjCType
     * @paramLabel at
     */
    decodeValue(ofObjCType: Swift.UnsafePointer<Swift.Int8>, at: Swift.UnsafeMutableRawPointer): void;
    /**
     * Decodes and returns a previously-encoded object that was previously encoded with 
 or 
 and associated with the string 
.
     * @paramLabel of
     * @paramLabel forKey
     */
    decodeObject<DecodedObjectType>(of: DecodedObjectType, forKey: Swift.String): DecodedObjectType;
    /**
     * Decodes and returns a previously-encoded object that was previously encoded with 
 or 
 and associated with the string 
.
     * @paramLabel of
     * @paramLabel forKey
     */
    decodeObject(of: Swift.AnyObject.Type[], forKey: Swift.String): any;
    /**
     * Decode an object as one of several expected types, failing if the archived type does not match.
     */
    decodeTopLevelObject(): any;
    /**
     * Decode an object as one of several expected types, failing if the archived type does not match.
     * @paramLabel forKey
     */
    decodeTopLevelObject(forKey: Swift.String): any;
    /**
     * Decode an object as one of several expected types, failing if the archived type does not match.
     * @paramLabel of
     * @paramLabel forKey
     */
    decodeTopLevelObject<DecodedObjectType>(of: DecodedObjectType, forKey: Swift.String): DecodedObjectType;
    /**
     * Decode an object as one of several expected types, failing if the archived type does not match.
     * @paramLabel of
     * @paramLabel forKey
     */
    decodeTopLevelObject(of: Swift.AnyObject.Type[], forKey: Swift.String): any;
    /**
     * @paramLabel ofClass
     * @paramLabel forKey
     */
    decodeArrayOfObjects<DecodedObject>(ofClass: DecodedObject, forKey: Swift.String): DecodedObject[];
    /**
     * @paramLabel ofClasses
     * @paramLabel forKey
     */
    decodeArrayOfObjects(ofClasses: Swift.AnyObject.Type[], forKey: Swift.String): any[];
    /**
     * @paramLabel withKeyClass
     * @paramLabel objectClass
     * @paramLabel forKey
     */
    decodeDictionary<DecodedKey, DecodedObject>(withKeyClass: DecodedKey, objectClass: DecodedObject, forKey: Swift.String): ;
    /**
     * @paramLabel withKeysOfClasses
     * @paramLabel objectsOfClasses
     * @paramLabel forKey
     */
    decodeDictionary(withKeysOfClasses: Swift.AnyObject.Type[], objectsOfClasses: Swift.AnyObject.Type[], forKey: Swift.String): ;
}