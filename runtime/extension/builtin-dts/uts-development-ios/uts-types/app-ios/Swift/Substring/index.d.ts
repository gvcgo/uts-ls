export * from "./UnicodeScalarView"
export * from "./UTF16View"
export * from "./UTF8View"

import * as Swift from 'Swift';

/**
 * A slice of a string.
 */
export class Substring{
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     */
    constructor();
    /**
     * Returns whether this string is capable of providing access to
 
validly-encoded UTF-8 contents in contiguous memory in O(1) time.
     */
    isContiguousUTF8: Swift.Bool
    /**
     * If this string is not contiguous, make it so. If this mutates the
 
substring, it will invalidate any pre-existing indices.
     */
    makeContiguousUTF8(): void;
    /**
     * @paramLabel _
     */
    withUTF8<R>(param1: (param0: (Swift.UnsafeBufferPointer<Swift.UInt8>))=> R): R;
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel stringInterpolation
     */
    constructor(stringInterpolation: Swift.DefaultStringInterpolation);
    /**
     * Returns the underlying string from which this substring was derived.
     */
    base: Swift.String
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Swift.String.Index
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.String.Index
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
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<C>(param1: Swift.Range<Swift.String.Index>, _with: C): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange(param1: Swift.Range<Swift.String.Index>, _with: Swift.Substring): void;
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel decoding
     * @paramLabel as
     */
    constructor<C, Encoding>(decoding: C, as: Encoding);
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel cString
     */
    constructor(cString: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel decodingCString
     * @paramLabel as
     */
    constructor<Encoding>(decodingCString: Swift.UnsafePointer<Encoding.CodeUnit>, as: Encoding);
    /**
     * @paramLabel _
     */
    withCString<Result>(param1: (param0: (Swift.UnsafePointer<Swift.Int8>))=> Result): Result;
    /**
     * @paramLabel encodedAs
     * @paramLabel _
     */
    withCString<Result, TargetEncoding>(encodedAs: TargetEncoding, param2: (param0: (Swift.UnsafePointer<TargetEncoding.CodeUnit>))=> Result): Result;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    utf8: Swift.Substring.UTF8View
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring.UTF8View);
    utf16: Swift.Substring.UTF16View
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring.UTF16View);
    unicodeScalars: Swift.Substring.UnicodeScalarView
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring.UnicodeScalarView);
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * Adds an element to the end of the collection.
     * @paramLabel contentsOf
     */
    append<S>(contentsOf: S): void;
    lowercased(): Swift.String;
    uppercased(): Swift.String;
    /**
     * @paramLabel _
     */
    filter(param1: (param0: (Swift.Character))=> Swift.Bool): Swift.String;
    /**
     * Appends the given string to the stream.
     * @paramLabel _
     */
    write(param1: Swift.String): void;
    /**
     * Appends the given string to the stream.
     * @paramLabel to
     */
    write<Target>(to: Target): void;
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel unicodeScalarLiteral
     */
    constructor(unicodeScalarLiteral: Swift.String);
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel extendedGraphemeClusterLiteral
     */
    constructor(extendedGraphemeClusterLiteral: Swift.String);
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * A custom playground Quick Look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}