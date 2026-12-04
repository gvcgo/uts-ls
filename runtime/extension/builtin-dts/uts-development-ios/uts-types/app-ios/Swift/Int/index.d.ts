export * from "./SIMD64Storage"
export * from "./SIMD32Storage"
export * from "./SIMD16Storage"
export * from "./SIMD8Storage"
export * from "./SIMD4Storage"
export * from "./SIMD2Storage"
export * from "./Words"

import * as Swift from 'Swift';

/**
 * A signed integer value type.
 */
export class Int{
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.UInt);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel _
     */
    constructor(param1: Swift.Float16);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Float16);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel _
     */
    constructor(param1: Swift.Float);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Float);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel _
     */
    constructor(param1: Swift.Double);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Double);
    /**
     * Returns the sum of this value and the given value, along with a Boolean
 
value indicating whether overflow occurred in the operation.
     * @paramLabel _
     */
    addingReportingOverflow(param1: Swift.Int): [Swift.Int, Swift.Bool];
    /**
     * Returns the difference obtained by subtracting the given value from this
 
value, along with a Boolean value indicating whether overflow occurred in
 
the operation.
     * @paramLabel _
     */
    subtractingReportingOverflow(param1: Swift.Int): [Swift.Int, Swift.Bool];
    /**
     * Returns the product of this value and the given value, along with a
 
Boolean value indicating whether overflow occurred in the operation.
     * @paramLabel by
     */
    multipliedReportingOverflow(by: Swift.Int): [Swift.Int, Swift.Bool];
    /**
     * Returns the quotient obtained by dividing this value by the given value,
 
along with a Boolean value indicating whether overflow occurred in the
 
operation.
     * @paramLabel by
     */
    dividedReportingOverflow(by: Swift.Int): [Swift.Int, Swift.Bool];
    /**
     * Returns the remainder after dividing this value by the given value, along
 
with a Boolean value indicating whether overflow occurred during division.
     * @paramLabel dividingBy
     */
    remainderReportingOverflow(dividingBy: Swift.Int): [Swift.Int, Swift.Bool];
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &>>=(param1: Swift.Int, param2: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &<<=(param1: Swift.Int, param2: Swift.Int): void;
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
    words: Swift.Int.Words
    /**
     * The magnitude of this value.
     */
    magnitude: Swift.UInt
    /**
     * Returns a tuple containing the high and low parts of the result of
 
multiplying this value by the given value.
     * @paramLabel by
     */
    multipliedFullWidth(by: Swift.Int): [Swift.Int, Swift.UInt];
    /**
     * Returns a tuple containing the quotient and remainder of dividing the
 
given value by this value.
     * @paramLabel _
     */
    dividingFullWidth(param1: [Swift.Int, Swift.UInt]): [Swift.Int, Swift.Int];
    /**
     * A representation of this integer with the byte order swapped.
     */
    byteSwapped: Swift.Int
    /**
     * Returns 
 if this value is negative and 
 if it’s positive;
 
otherwise, 
.
     */
    signum(): Swift.Int;
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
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
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel codingKey
     */
    constructor<T>(codingKey: T);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.OpaquePointer);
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
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.ObjectIdentifier);
    /**
     * Creates an integer from the given floating-point value, rounding toward
 
zero. Any fractional part of the value passed as 
 is removed.
     * @paramLabel bitPattern
     */
    constructor<P>(bitPattern: P);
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
    static &>>(param1: Swift.Int, param2: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &<<(param1: Swift.Int, param2: Swift.Int): Swift.Int;
    /**
     * Returns the distance from this value to the given value, expressed as a
 
stride.
     * @paramLabel to
     */
    distance(to: Swift.Int): Swift.Int;
    /**
     * Returns a value that is offset the specified distance from this value.
     * @paramLabel by
     */
    advanced(by: Swift.Int): Swift.Int;
}