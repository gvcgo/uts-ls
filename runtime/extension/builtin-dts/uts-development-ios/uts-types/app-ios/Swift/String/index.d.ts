export * from "./UTF8View"
export * from "./UnicodeScalarView"
export * from "./Iterator"
export * from "./Index"
export * from "./UTF16View"

import * as Encoding from 'Encoding';
import * as Swift from 'Swift';

/**
 * A Unicode string value that is a collection of characters.
 */
export class String{
    /**
     * Creates a String having the given content.
     */
    constructor();
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.Character);
    /**
     * Creates a String having the given content.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    codingKey: Swift.CodingKey
    /**
     * Creates a String having the given content.
     * @paramLabel codingKey
     */
    constructor<T>(codingKey: T);
    /**
     * Creates a String having the given content.
     * @paramLabel cString
     */
    constructor(cString: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Creates a String having the given content.
     * @paramLabel cString
     */
    constructor(cString: Swift.Int8[]);
    /**
     * Creates a String having the given content.
     * @paramLabel cString
     */
    constructor(cString: Swift.Int8);
    /**
     * Creates a String having the given content.
     * @paramLabel cString
     */
    constructor(cString: Swift.UnsafePointer<Swift.UInt8>);
    /**
     * Creates a String having the given content.
     * @paramLabel cString
     */
    constructor(cString: Swift.UInt8[]);
    /**
     * Creates a String having the given content.
     * @paramLabel cString
     */
    constructor(cString: Swift.String);
    /**
     * Creates a String having the given content.
     * @paramLabel cString
     */
    constructor(cString: Swift.UInt8);
    /**
     * Creates a String having the given content.
     * @paramLabel validatingUTF8
     */
    constructor(validatingUTF8: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Creates a String having the given content.
     * @paramLabel validatingUTF8
     */
    constructor(validatingUTF8: Swift.Int8[]);
    /**
     * Creates a String having the given content.
     * @paramLabel validatingUTF8
     */
    constructor(validatingUTF8: Swift.String);
    /**
     * Creates a String having the given content.
     * @paramLabel validatingUTF8
     */
    constructor(validatingUTF8: Swift.Int8);
    /**
     * @paramLabel _
     * @paramLabel as
     * @paramLabel repairingInvalidCodeUnits
     */
    static decodeCString<Encoding>(param1: Swift.UnsafePointer<Encoding.CodeUnit>, as: Encoding, repairingInvalidCodeUnits: Swift.Bool): [Swift.String, Swift.Bool];
    /**
     * @paramLabel _
     * @paramLabel as
     * @paramLabel repairingInvalidCodeUnits
     */
    static decodeCString<Encoding>(param1: Encoding.CodeUnit[], as: Encoding, repairingInvalidCodeUnits: Swift.Bool): [Swift.String, Swift.Bool];
    /**
     * @paramLabel _
     * @paramLabel as
     * @paramLabel repairingInvalidCodeUnits
     */
    static decodeCString<Encoding>(param1: Swift.String, as: Encoding, repairingInvalidCodeUnits: Swift.Bool): [Swift.String, Swift.Bool];
    /**
     * @paramLabel _
     * @paramLabel as
     * @paramLabel repairingInvalidCodeUnits
     */
    static decodeCString<Encoding>(param1: Encoding.CodeUnit, as: Encoding, repairingInvalidCodeUnits: Swift.Bool): [Swift.String, Swift.Bool];
    /**
     * Creates a String having the given content.
     * @paramLabel decodingCString
     * @paramLabel as
     */
    constructor<Encoding>(decodingCString: Swift.UnsafePointer<Encoding.CodeUnit>, as: Encoding);
    /**
     * Creates a String having the given content.
     * @paramLabel decodingCString
     * @paramLabel as
     */
    constructor<Encoding>(decodingCString: Encoding.CodeUnit[], as: Encoding);
    /**
     * Creates a String having the given content.
     * @paramLabel decodingCString
     * @paramLabel as
     */
    constructor<Encoding>(decodingCString: Swift.String, as: Encoding);
    /**
     * Creates a String having the given content.
     * @paramLabel decodingCString
     * @paramLabel as
     */
    constructor<Encoding>(decodingCString: Encoding.CodeUnit, as: Encoding);
    /**
     * @paramLabel _
     */
    withCString<Result>(param1: (param0: (Swift.UnsafePointer<Swift.Int8>))=> Result): Result;
    /**
     * A mirror that reflects the 
 instance.
     */
    customMirror: Swift.Mirror
    /**
     * A custom playground Quick Look for the 
 instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    /**
     * Appends the given string to this string.
     * @paramLabel _
     */
    write(param1: Swift.String): void;
    /**
     * Appends the given string to this string.
     * @paramLabel to
     */
    write<Target>(to: Target): void;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a String having the given content.
     * @paramLabel decoding
     * @paramLabel as
     */
    constructor<C, Encoding>(decoding: C, as: Encoding);
    /**
     * Creates a String having the given content.
     * @paramLabel unsafeUninitializedCapacity
     * @paramLabel initializingUTF8With
     */
    constructor(unsafeUninitializedCapacity: Swift.Int, initializingUTF8With: (param0: (Swift.UnsafeMutableBufferPointer<Swift.UInt8>))=> Swift.Int);
    /**
     * @paramLabel encodedAs
     * @paramLabel _
     */
    withCString<Result, TargetEncoding>(encodedAs: TargetEncoding, param2: (param0: (Swift.UnsafePointer<TargetEncoding.CodeUnit>))=> Result): Result;
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.Unicode.Scalar);
    /**
     * Creates a String having the given content.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * A representation of the string that is suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Returns a lowercase version of the string.
     */
    lowercased(): Swift.String;
    /**
     * Returns an uppercase version of the string.
     */
    uppercased(): Swift.String;
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor<T>(param1: T);
    /**
     * The value of this string.
     */
    description: Swift.String
    /**
     * The position of the first character in a nonempty string.
     */
    startIndex: Swift.String.Index
    /**
     * A string’s “past the end” position—that is, the position one greater
 
than the last valid subscript argument.
     */
    endIndex: Swift.String.Index
    /**
     * The number of characters in a string.
     */
    count: Swift.Int
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index(after: Swift.String.Index): Swift.String.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index(before: Swift.String.Index): Swift.String.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index(param1: Swift.String.Index, offsetBy: Swift.Int): Swift.String.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index(param1: Swift.String.Index, offsetBy: Swift.Int, limitedBy: Swift.String.Index): Swift.String.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance(from: Swift.String.Index, to: Swift.String.Index): Swift.Int;
    /**
     * Returns an iterator over the elements of the collection.
     */
    makeIterator(): Swift.String.Iterator;
    /**
     * Returns whether this string is capable of providing access to
 
validly-encoded UTF-8 contents in contiguous memory in O(1) time.
     */
    isContiguousUTF8: Swift.Bool
    /**
     * If this string is not contiguous, make it so. If this mutates the string,
 
it will invalidate any pre-existing indices.
     */
    makeContiguousUTF8(): void;
    /**
     * @paramLabel _
     */
    withUTF8<R>(param1: (param0: (Swift.UnsafeBufferPointer<Swift.UInt8>))=> R): R;
    /**
     * Creates a String having the given content.
     * @paramLabel stringInterpolation
     */
    constructor(stringInterpolation: Swift.DefaultStringInterpolation);
    /**
     * Creates a String having the given content.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor(repeating: Swift.String, count: Swift.Int);
    /**
     * A Boolean value indicating whether a string has no characters.
     */
    isEmpty: Swift.Bool
    /**
     * @paramLabel _
     */
    hasPrefix(param1: Swift.String): Swift.Bool;
    /**
     * @paramLabel _
     */
    hasSuffix(param1: Swift.String): Swift.Bool;
    /**
     * Creates a String having the given content.
     * @paramLabel _
     * @paramLabel radix
     * @paramLabel uppercase
     */
    constructor<T>(param1: T, radix: Swift.Int, uppercase: Swift.Bool);
    /**
     * Creates a String having the given content.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor(repeating: Swift.Character, count: Swift.Int);
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * Reserves enough space in the string’s underlying storage to store the
 
specified number of ASCII characters.
     * @paramLabel _
     */
    reserveCapacity(param1: Swift.Int): void;
    /**
     * Appends the given character to the string.
     * @paramLabel _
     */
    append(param1: Swift.String): void;
    /**
     * Appends the given character to the string.
     * @paramLabel _
     */
    append(param1: Swift.Character): void;
    /**
     * Appends the given character to the string.
     * @paramLabel contentsOf
     */
    append(contentsOf: Swift.String): void;
    /**
     * Appends the given character to the string.
     * @paramLabel contentsOf
     */
    append(contentsOf: Swift.Substring): void;
    /**
     * Appends the given character to the string.
     * @paramLabel contentsOf
     */
    append<S>(contentsOf: S): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<C>(param1: Swift.Range<Swift.String.Index>, _with: C): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: Swift.Character, at: Swift.String.Index): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel contentsOf
     * @paramLabel at
     */
    insert<S>(contentsOf: S, at: Swift.String.Index): void;
    /**
     * Removes and returns the element at the specified position.
     * @paramLabel at
     */
    remove(at: Swift.String.Index): Swift.Character;
    /**
     * Removes the elements in the specified subrange from the collection.
     * @paramLabel _
     */
    removeSubrange(param1: Swift.Range<Swift.String.Index>): void;
    /**
     * Removes all the elements that satisfy the given predicate.
     * @paramLabel keepingCapacity
     */
    removeAll(keepingCapacity: Swift.Bool): void;
    /**
     * Returns the maximum element in the sequence, using the given predicate
 
as the comparison between elements.
     * @paramLabel _
     * @paramLabel _
     */
    max<T>(param1: T, param2: T): T;
    /**
     * Returns the minimum element in the sequence, using the given predicate as
 
the comparison between elements.
     * @paramLabel _
     * @paramLabel _
     */
    min<T>(param1: T, param2: T): T;
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.String.UnicodeScalarView);
    /**
     * The string’s value represented as a collection of Unicode scalar values.
     */
    unicodeScalars: Swift.String.UnicodeScalarView
    /**
     * A UTF-16 encoding of 
.
     */
    utf16: Swift.String.UTF16View
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.String.UTF16View);
    /**
     * A UTF-8 encoding of 
.
     */
    utf8: Swift.String.UTF8View
    /**
     * A contiguously stored null-terminated UTF-8 representation of the string.
     */
    utf8CString: Swift.ContiguousArray<Swift.Int8>
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.String.UTF8View);
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring);
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring.UTF8View);
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring.UTF16View);
    /**
     * Creates a String having the given content.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring.UnicodeScalarView);
    /**
     * Creates a String having the given content.
     * @paramLabel describing
     */
    constructor<Subject>(describing: Subject);
    /**
     * Creates a String having the given content.
     * @paramLabel describing
     */
    constructor<Subject>(describing: Subject);
    /**
     * Creates a String having the given content.
     * @paramLabel describing
     */
    constructor<Subject>(describing: Subject);
    /**
     * Creates a String having the given content.
     * @paramLabel describing
     */
    constructor<Subject>(describing: Subject);
    /**
     * Creates a String having the given content.
     * @paramLabel reflecting
     */
    constructor<Subject>(reflecting: Subject);
}