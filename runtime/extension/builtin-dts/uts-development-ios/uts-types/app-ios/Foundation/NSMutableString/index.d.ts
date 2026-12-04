import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A dynamic plain-text Unicode string object, for use instead of a 
 variable in cases that require reference semantics. 
 */
export class NSMutableString extends Foundation.NSString{
    /**
     * Replaces the characters from 
 with those in 
.
     * @paramLabel in
     * @paramLabel with
     */
    replaceCharacters(_in: Foundation._NSRange, _with: Swift.String): void;
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     */
    constructor();
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel charactersNoCopy
     * @paramLabel length
     * @paramLabel freeWhenDone
     */
    constructor(charactersNoCopy: Swift.UnsafeMutablePointer<Swift.UInt16>, length: Swift.Int, freeWhenDone: Swift.Bool);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel charactersNoCopy
     * @paramLabel length
     * @paramLabel deallocator
     */
    constructor(charactersNoCopy: Swift.UnsafeMutablePointer<Swift.UInt16>, length: Swift.Int, deallocator: (param0: [Swift.UnsafeMutablePointer<Swift.UInt16>, Swift.Int])=> void);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel characters
     * @paramLabel length
     */
    constructor(characters: Swift.UnsafePointer<Swift.UInt16>, length: Swift.Int);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel utf8String
     */
    constructor(utf8String: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel format
     * @paramLabel arguments
     */
    constructor(format: Swift.String, arguments: Swift.CVaListPointer);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel format
     * @paramLabel locale
     * @paramLabel arguments
     */
    constructor(format: Swift.String, locale: any, arguments: Swift.CVaListPointer);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel data
     * @paramLabel encoding
     */
    constructor(data: Foundation.Data, encoding: Swift.UInt);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel bytes
     * @paramLabel length
     * @paramLabel encoding
     */
    constructor(bytes: Swift.UnsafeRawPointer, length: Swift.Int, encoding: Swift.UInt);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel encoding
     * @paramLabel freeWhenDone
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, encoding: Swift.UInt, freeWhenDone: Swift.Bool);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel encoding
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, encoding: Swift.UInt, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel cString
     * @paramLabel encoding
     */
    constructor(cString: Swift.UnsafePointer<Swift.Int8>, encoding: Swift.UInt);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel contentsOf
     * @paramLabel encoding
     */
    constructor(contentsOf: Foundation.URL, encoding: Swift.UInt);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel contentsOfFile
     * @paramLabel encoding
     */
    constructor(contentsOfFile: Swift.String, encoding: Swift.UInt);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel contentsOf
     * @paramLabel usedEncoding
     */
    constructor(contentsOf: Foundation.URL, usedEncoding: Swift.UnsafeMutablePointer<Swift.UInt>);
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel contentsOfFile
     * @paramLabel usedEncoding
     */
    constructor(contentsOfFile: Swift.String, usedEncoding: Swift.UnsafeMutablePointer<Swift.UInt>);
    /**
     * Inserts into the receiver the characters of a given string at a given location.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: Swift.String, at: Swift.Int): void;
    /**
     * Removes from the receiver the characters in a given range.
     * @paramLabel in
     */
    deleteCharacters(_in: Foundation._NSRange): void;
    /**
     * Adds to the end of the receiver the characters of a given string.
     * @paramLabel _
     */
    append(param1: Swift.String): void;
    /**
     * Replaces the characters of the receiver with those in a given string.
     * @paramLabel _
     */
    setString(param1: Swift.String): void;
    /**
     * Replaces all occurrences of a given string in a given range with another given string, returning the number of replacements.
     * @paramLabel of
     * @paramLabel with
     * @paramLabel options
     * @paramLabel range
     */
    replaceOccurrences(of: Swift.String, _with: Swift.String, options: Foundation.NSString.CompareOptions, range: Foundation._NSRange): Swift.Int;
    /**
     * Transliterates the receiver by applying a specified ICU string transform.
     * @paramLabel _
     * @paramLabel reverse
     * @paramLabel range
     * @paramLabel updatedRange
     */
    applyTransform(param1: Foundation.StringTransform, reverse: Swift.Bool, range: Foundation._NSRange, updatedRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Swift.Bool;
    /**
     * Returns an 
 object initialized with initial storage for a given number of characters,
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * @paramLabel _
     * @paramLabel _
     */
    appendFormat(param1: Foundation.NSString, param2: Swift.CVarArg[]): void;
}