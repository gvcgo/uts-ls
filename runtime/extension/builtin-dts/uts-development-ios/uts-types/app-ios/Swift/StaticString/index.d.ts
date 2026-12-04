import * as Swift from 'Swift';

/**
 * A string type designed to represent text that is known at compile time.
 */
export class StaticString{
    /**
     * Creates an instance initialized to the given value.
     */
    constructor();
    /**
     * A pointer to a null-terminated sequence of UTF-8 code units.
     */
    utf8Start: Swift.UnsafePointer<Swift.UInt8>
    /**
     * A single Unicode scalar value.
     */
    unicodeScalar: Swift.Unicode.Scalar
    /**
     * The number of UTF-8 code units (excluding the null terminator).
     */
    utf8CodeUnitCount: Swift.Int
    /**
     * A Boolean value that indicates whether the static string stores a
 
pointer to a null-terminated sequence of UTF-8 code units.
     */
    hasPointerRepresentation: Swift.Bool
    /**
     * A Boolean value that indicates whether the static string represents only
 
ASCII code units (or an ASCII scalar value).
     */
    isASCII: Swift.Bool
    /**
     * @paramLabel _
     */
    withUTF8Buffer<R>(param1: (param0: (Swift.UnsafeBufferPointer<Swift.UInt8>))=> R): R;
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel unicodeScalarLiteral
     */
    constructor(unicodeScalarLiteral: Swift.StaticString);
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel extendedGraphemeClusterLiteral
     */
    constructor(extendedGraphemeClusterLiteral: Swift.StaticString);
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.StaticString);
    /**
     * A textual representation of the static string.
     */
    description: Swift.String
    /**
     * A textual representation of the static string, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
}