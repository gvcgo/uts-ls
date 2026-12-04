export * from "./SIMD64Storage"
export * from "./SIMD32Storage"
export * from "./SIMD16Storage"
export * from "./SIMD8Storage"
export * from "./SIMD4Storage"
export * from "./SIMD2Storage"
export * from "./Words"

import * as Swift from 'Swift';

/**
 * A 32-bit unsigned integer value
 
type.
 */
export class UInt32{
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.Int32);
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel _
     */
    constructor(param1: Swift.Float16);
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Float16);
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel _
     */
    constructor(param1: Swift.Float);
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Float);
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel _
     */
    constructor(param1: Swift.Double);
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Double);
    /**
     * Returns the sum of this value and the given value, along with a Boolean
 
value indicating whether overflow occurred in the operation.
     * @paramLabel _
     */
    addingReportingOverflow(param1: Swift.UInt32): [Swift.UInt32, Swift.Bool];
    /**
     * Returns the difference obtained by subtracting the given value from this
 
value, along with a Boolean value indicating whether overflow occurred in
 
the operation.
     * @paramLabel _
     */
    subtractingReportingOverflow(param1: Swift.UInt32): [Swift.UInt32, Swift.Bool];
    /**
     * Returns the product of this value and the given value, along with a
 
Boolean value indicating whether overflow occurred in the operation.
     * @paramLabel by
     */
    multipliedReportingOverflow(by: Swift.UInt32): [Swift.UInt32, Swift.Bool];
    /**
     * Returns the quotient obtained by dividing this value by the given value,
 
along with a Boolean value indicating whether overflow occurred in the
 
operation.
     * @paramLabel by
     */
    dividedReportingOverflow(by: Swift.UInt32): [Swift.UInt32, Swift.Bool];
    /**
     * Returns the remainder after dividing this value by the given value, along
 
with a Boolean value indicating whether overflow occurred during division.
     * @paramLabel dividingBy
     */
    remainderReportingOverflow(dividingBy: Swift.UInt32): [Swift.UInt32, Swift.Bool];
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &>>=(param1: Swift.UInt32, param2: Swift.UInt32): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &<<=(param1: Swift.UInt32, param2: Swift.UInt32): void;
    /**
     * The number of bits in the binary representation of this value.
     */
    static bitWidth: Swift.Int
    /**
     * The number of leading zeros in this value’s binary representation.
     */
    leadingZeroBitCount: Swift.Int
    /**
     * The number of trailing zeros in this value’s binary representation.
     */
    trailingZeroBitCount: Swift.Int
    /**
     * The number of bits equal to 1 in this value’s binary representation.
     */
    nonzeroBitCount: Swift.Int
    /**
     * A collection containing the words of this value’s binary
 
representation, in order from the least significant to most significant.
     */
    words: Swift.UInt32.Words
    /**
     * Returns a tuple containing the high and low parts of the result of
 
multiplying this value by the given value.
     * @paramLabel by
     */
    multipliedFullWidth(by: Swift.UInt32): [Swift.UInt32, Swift.UInt32];
    /**
     * Returns a tuple containing the quotient and remainder of dividing the
 
given value by this value.
     * @paramLabel _
     */
    dividingFullWidth(param1: [Swift.UInt32, Swift.UInt32]): [Swift.UInt32, Swift.UInt32];
    /**
     * A representation of this integer with the byte order swapped.
     */
    byteSwapped: Swift.UInt32
    /**
     * Returns 
 if this value is negative and 
 if it’s positive;
 
otherwise, 
.
     */
    signum(): Swift.UInt32;
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel _
     */
    constructor(param1: Swift.Unicode.Scalar);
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
     * @paramLabel _
     * @paramLabel _
     */
    static &>>(param1: Swift.UInt32, param2: Swift.UInt32): Swift.UInt32;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &<<(param1: Swift.UInt32, param2: Swift.UInt32): Swift.UInt32;
}