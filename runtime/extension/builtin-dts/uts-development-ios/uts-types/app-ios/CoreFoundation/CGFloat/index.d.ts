import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * The basic type for floating-point scalar values in Core Graphics and related frameworks.
 */
export class CGFloat{
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     */
    constructor();
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel _
     */
    constructor(param1: Swift.Float);
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel _
     */
    constructor(param1: Swift.Double);
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel _
     */
    constructor(param1: CoreGraphics.CGFloat);
    /**
     * The native value.
     */
    native: Swift.Double
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel _
     */
    constructor<T>(param1: T);
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel exactly
     */
    constructor<T>(exactly: T);
    magnitude: CoreGraphics.CGFloat
    /**
     * The number of bits used to represent the exponent.
     */
    static exponentBitCount: Swift.Int
    /**
     * For fixed-width floating-point types, this is the number of fractional significand bits.
     */
    static significandBitCount: Swift.Int
    bitPattern: Swift.UInt
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.UInt);
    /**
     * 
 if the sign bit of 
 is set, and 
 otherwise. Implements the IEEE 754 
 operation.
     */
    sign: Swift.FloatingPointSign
    /**
     * The raw encoding of the exponent field of the floating-point value.
     */
    exponentBitPattern: Swift.UInt
    /**
     * The raw encoding of the significand field of the floating-point value.
     */
    significandBitPattern: Swift.UInt
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel sign
     * @paramLabel exponentBitPattern
     * @paramLabel significandBitPattern
     */
    constructor(sign: Swift.FloatingPointSign, exponentBitPattern: Swift.UInt, significandBitPattern: Swift.UInt);
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel nan
     * @paramLabel signaling
     */
    constructor(nan: Swift.UInt, signaling: Swift.Bool);
    /**
     * The positive infinity.
     */
    static infinity: CoreGraphics.CGFloat
    /**
     * A quiet NaN.
     */
    static nan: CoreGraphics.CGFloat
    /**
     * A signaling NaN (not-a-number).
     */
    static signalingNaN: CoreGraphics.CGFloat
    /**
     * The greatest finite number.
     */
    static greatestFiniteMagnitude: CoreGraphics.CGFloat
    /**
     * The mathematical constant π (3.14159…).
     */
    static pi: CoreGraphics.CGFloat
    /**
     * The unit in the last place of 
.
     */
    ulp: CoreGraphics.CGFloat
    /**
     * The least positive normal number.
     */
    static leastNormalMagnitude: CoreGraphics.CGFloat
    /**
     * The least positive number.
     */
    static leastNonzeroMagnitude: CoreGraphics.CGFloat
    /**
     * The integer part of the base-r logarithm of the magnitude of 
, where r is the radix (2 for binary, 10 for decimal). Implements the IEEE 754 
 operation.
     */
    exponent: Swift.Int
    /**
     * The significant digits, or mantissa, of the floating-point number.
     */
    significand: CoreGraphics.CGFloat
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel sign
     * @paramLabel exponent
     * @paramLabel significand
     */
    constructor(sign: Swift.FloatingPointSign, exponent: Swift.Int, significand: CoreGraphics.CGFloat);
    /**
     * Rounds this value to an integral value using “schoolbook rounding.”
     * @paramLabel _
     */
    round(param1: Swift.FloatingPointRoundingRule): void;
    /**
     * The least representable value that compares greater than 
.
     */
    nextUp: CoreGraphics.CGFloat
    /**
     * Replace 
 with its additive inverse.
     */
    negate(): void;
    /**
     * Replace self with the remainder of 
 divided by 
 using truncating division. Similar to the C standard library function 
.
     * @paramLabel dividingBy
     */
    formTruncatingRemainder(dividingBy: CoreGraphics.CGFloat): void;
    /**
     * @paramLabel dividingBy
     */
    formRemainder(dividingBy: CoreGraphics.CGFloat): void;
    formSquareRoot(): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    addProduct(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): void;
    /**
     * IEEE 754 equality predicate.
     * @paramLabel to
     */
    isEqual(to: CoreGraphics.CGFloat): Swift.Bool;
    /**
     * IEEE 754 less-than predicate.
     * @paramLabel than
     */
    isLess(than: CoreGraphics.CGFloat): Swift.Bool;
    /**
     * IEEE 754 less-than-or-equal predicate.
     * @paramLabel _
     */
    isLessThanOrEqualTo(param1: CoreGraphics.CGFloat): Swift.Bool;
    /**
     * 
 iff 
 is normal (not zero, subnormal, infinity, or NaN).
     */
    isNormal: Swift.Bool
    /**
     * 
 iff 
 is zero, subnormal, or normal (not infinity or NaN).
     */
    isFinite: Swift.Bool
    /**
     * 
 iff 
 is +0.0 or -0.0.
     */
    isZero: Swift.Bool
    /**
     * 
 iff 
 is subnormal.
     */
    isSubnormal: Swift.Bool
    /**
     * 
 iff 
 is infinity.
     */
    isInfinite: Swift.Bool
    /**
     * 
 iff 
 is NaN.
     */
    isNaN: Swift.Bool
    /**
     * True if and only if 
 is a signaling NaN.
     */
    isSignalingNaN: Swift.Bool
    /**
     * True if and only if 
 is canonical.
     */
    isCanonical: Swift.Bool
    floatingPointClass: Swift.FloatingPointClassification
    /**
     * The least-magnitude member of the binade of 
.
     */
    binade: CoreGraphics.CGFloat
    /**
     * The number of bits required to represent significand.
     */
    significandWidth: Swift.Int
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel floatLiteral
     */
    constructor(floatLiteral: Swift.Double);
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel integerLiteral
     */
    constructor(integerLiteral: Swift.Int);
    /**
     * A mirror that reflects the 
 instance.
     */
    customMirror: Swift.Mirror
    /**
     * A textual representation of 
.
     */
    description: Swift.String
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * Returns a stride 
 such that 
 approximates 
.
     * @paramLabel to
     */
    distance(to: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
    /**
     * Returns a 
 
 such that 
 approximates 
.
     * @paramLabel by
     */
    advanced(by: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
    /**
     * Creates a new floating-point value using the sign of one value and the magnitude of another.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}