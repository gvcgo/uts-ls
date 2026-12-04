export * from "./SIMD64Storage"
export * from "./SIMD32Storage"
export * from "./SIMD16Storage"
export * from "./SIMD8Storage"
export * from "./SIMD4Storage"
export * from "./SIMD2Storage"

import * as Swift from 'Swift';

/**
 * A double-precision, floating-point value type.
 */
export class Double{
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     */
    constructor();
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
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
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel _
     */
    constructor(param1: Swift.Substring);
    /**
     * A textual representation of the value.
     */
    description: Swift.String
    /**
     * A textual representation of the value, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * @paramLabel to
     */
    write<Target>(to: Target): void;
    /**
     * The number of bits used to represent the type’s exponent.
     */
    static exponentBitCount: Swift.Int
    /**
     * The available number of fractional significand bits.
     */
    static significandBitCount: Swift.Int
    /**
     * The bit pattern of the value’s encoding.
     */
    bitPattern: Swift.UInt64
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.UInt64);
    /**
     * The sign of the floating-point value.
     */
    sign: Swift.FloatingPointSign
    /**
     * The raw encoding of the value’s exponent field.
     */
    exponentBitPattern: Swift.UInt
    /**
     * The raw encoding of the value’s significand field.
     */
    significandBitPattern: Swift.UInt64
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel sign
     * @paramLabel exponentBitPattern
     * @paramLabel significandBitPattern
     */
    constructor(sign: Swift.FloatingPointSign, exponentBitPattern: Swift.UInt, significandBitPattern: Swift.UInt64);
    /**
     * A Boolean value indicating whether the instance’s representation is in
 
its canonical form.
     */
    isCanonical: Swift.Bool
    /**
     * Positive infinity.
     */
    static infinity: Swift.Double
    /**
     * A quiet NaN (“not a number”).
     */
    static nan: Swift.Double
    /**
     * A signaling NaN (“not a number”).
     */
    static signalingNaN: Swift.Double
    /**
     * The greatest finite number representable by this type.
     */
    static greatestFiniteMagnitude: Swift.Double
    /**
     * The 
, approximately equal to 3.14159.
     */
    static pi: Swift.Double
    /**
     * The unit in the last place of this value.
     */
    ulp: Swift.Double
    /**
     * The least positive normal number.
     */
    static leastNormalMagnitude: Swift.Double
    /**
     * The least positive number.
     */
    static leastNonzeroMagnitude: Swift.Double
    /**
     * The unit in the last place of 1.0.
     */
    static ulpOfOne: Swift.Double
    /**
     * The exponent of the floating-point value.
     */
    exponent: Swift.Int
    /**
     * The significand of the floating-point value.
     */
    significand: Swift.Double
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel sign
     * @paramLabel exponent
     * @paramLabel significand
     */
    constructor(sign: Swift.FloatingPointSign, exponent: Swift.Int, significand: Swift.Double);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel nan
     * @paramLabel signaling
     */
    constructor(nan: Swift.UInt64, signaling: Swift.Bool);
    /**
     * The least representable value that compares greater than this value.
     */
    nextUp: Swift.Double
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel signOf
     * @paramLabel magnitudeOf
     */
    constructor(signOf: Swift.Double, magnitudeOf: Swift.Double);
    /**
     * Rounds the value to an integral value using the specified rounding rule.
     * @paramLabel _
     */
    round(param1: Swift.FloatingPointRoundingRule): void;
    /**
     * Replaces this value with its additive inverse.
     */
    negate(): void;
    /**
     * Replaces this value with the remainder of itself divided by the given
 
value.
     * @paramLabel dividingBy
     */
    formRemainder(dividingBy: Swift.Double): void;
    /**
     * Replaces this value with the remainder of itself divided by the given
 
value using truncating division.
     * @paramLabel dividingBy
     */
    formTruncatingRemainder(dividingBy: Swift.Double): void;
    /**
     * Replaces this value with its square root, rounded to a representable
 
value.
     */
    formSquareRoot(): void;
    /**
     * Adds the product of the two given values to this value in place, computed
 
without intermediate rounding.
     * @paramLabel _
     * @paramLabel _
     */
    addProduct(param1: Swift.Double, param2: Swift.Double): void;
    /**
     * Returns a Boolean value indicating whether this instance is equal to the
 
given value.
     * @paramLabel to
     */
    isEqual(to: Swift.Double): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this instance is less than the
 
given value.
     * @paramLabel than
     */
    isLess(than: Swift.Double): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this instance is less than or
 
equal to the given value.
     * @paramLabel _
     */
    isLessThanOrEqualTo(param1: Swift.Double): Swift.Bool;
    /**
     * A Boolean value indicating whether this instance is normal.
     */
    isNormal: Swift.Bool
    /**
     * A Boolean value indicating whether this instance is finite.
     */
    isFinite: Swift.Bool
    /**
     * A Boolean value indicating whether the instance is equal to zero.
     */
    isZero: Swift.Bool
    /**
     * A Boolean value indicating whether the instance is subnormal.
     */
    isSubnormal: Swift.Bool
    /**
     * A Boolean value indicating whether the instance is infinite.
     */
    isInfinite: Swift.Bool
    /**
     * A Boolean value indicating whether the instance is NaN (“not a number”).
     */
    isNaN: Swift.Bool
    /**
     * A Boolean value indicating whether the instance is a signaling NaN.
     */
    isSignalingNaN: Swift.Bool
    /**
     * The floating-point value with the same sign and exponent as this value,
 
but with a significand of 1.0.
     */
    binade: Swift.Double
    /**
     * The number of bits required to represent the value’s significand.
     */
    significandWidth: Swift.Int
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel floatLiteral
     */
    constructor(floatLiteral: Swift.Double);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel integerLiteral
     */
    constructor(integerLiteral: Swift.Int64);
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
     * The magnitude of this value.
     */
    magnitude: Swift.Double
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel _
     */
    constructor(param1: Swift.Int);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel _
     */
    constructor<Source>(param1: Source);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel exactly
     */
    constructor<Source>(exactly: Source);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel _
     */
    constructor(param1: Swift.Float16);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Float16);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel _
     */
    constructor(param1: Swift.Float);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Float);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel _
     */
    constructor(param1: Swift.Double);
    /**
     * Creates a value with a primitive value.
 
If the conversion is not possible, returns nil.
     * @paramLabel exactly
     */
    constructor(exactly: Swift.Double);
    /**
     * Returns the distance from this value to the given value, expressed as a
 
stride.
     * @paramLabel to
     */
    distance(to: Swift.Double): Swift.Double;
    /**
     * Returns a value that is offset the specified distance from this value.
     * @paramLabel by
     */
    advanced(by: Swift.Double): Swift.Double;
}