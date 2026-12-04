export * from "./FormatStyle"
export * from "./ParseStrategy"

import * as S from 'S';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A structure representing a base-10 number.
 */
export class Decimal{
    /**
     * Creates a new decimal value by decoding from the given decoder.
     */
    constructor();
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _exponent
     * @paramLabel _length
     * @paramLabel _isNegative
     * @paramLabel _isCompact
     * @paramLabel _reserved
     * @paramLabel _mantissa
     */
    constructor(_exponent: Swift.Int32, _length: Swift.UInt32, _isNegative: Swift.UInt32, _isCompact: Swift.UInt32, _reserved: Swift.UInt32, _mantissa: [Swift.UInt16, Swift.UInt16, Swift.UInt16, Swift.UInt16, Swift.UInt16, Swift.UInt16, Swift.UInt16, Swift.UInt16]);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the decimal.
     */
    hashValue: Swift.Int
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel string
     * @paramLabel locale
     */
    constructor(_string: Swift.String, locale: Foundation.Locale);
    /**
     * A textual description of the decimal.
     */
    description: Swift.String
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this decimal value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel floatLiteral
     */
    constructor(floatLiteral: Swift.Double);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel integerLiteral
     */
    constructor(integerLiteral: Swift.Int);
    /**
     * The magnitude of this decimal.
     */
    magnitude: Foundation.Decimal
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel exactly
     */
    constructor<T>(exactly: T);
    /**
     * Negates this decimal.
     */
    negate(): void;
    /**
     * Returns the distance from this value to the specified value.
     * @paramLabel to
     */
    distance(to: Foundation.Decimal): Foundation.Decimal;
    /**
     * Returns a new value advanced by the given distance.
     * @paramLabel by
     */
    advanced(by: Foundation.Decimal): Foundation.Decimal;
    /**
     * The decimal that contains the smallest possible non-infinite magnitude for the underlying representation.
     */
    static leastFiniteMagnitude: Foundation.Decimal
    /**
     * The decimal that contains the largest possible non-infinite magnitude for the underlying representation.
     */
    static greatestFiniteMagnitude: Foundation.Decimal
    /**
     * The decimal value that represents the smallest possible normal magnitude for the underlying representation.
     */
    static leastNormalMagnitude: Foundation.Decimal
    /**
     * The decimal value that represents the smallest possible non-zero value for the underlying representation.
     */
    static leastNonzeroMagnitude: Foundation.Decimal
    /**
     * The mathematical constant pi.
     */
    static pi: Foundation.Decimal
    /**
     * A quiet representation of not-a-number.
     */
    static quietNaN: Foundation.Decimal
    /**
     * The value that represents "not a number."
     */
    static nan: Foundation.Decimal
    /**
     * The radix used by decimal numbers.
     */
    static radix: Swift.Int
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt8);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.Int8);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt16);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.Int16);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.Int32);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt64);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.Int64);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.Int);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.Double);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel sign
     * @paramLabel exponent
     * @paramLabel significand
     */
    constructor(sign: Swift.FloatingPointSign, exponent: Swift.Int, significand: Foundation.Decimal);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel signOf
     * @paramLabel magnitudeOf
     */
    constructor(signOf: Foundation.Decimal, magnitudeOf: Foundation.Decimal);
    /**
     * The exponent of the decimal.
     */
    exponent: Swift.Int
    /**
     * The significand of the decimal.
     */
    significand: Foundation.Decimal
    /**
     * The sign of the decimal.
     */
    sign: Swift.FloatingPointSign
    /**
     * The unit in the last place of the decimal.
     */
    ulp: Foundation.Decimal
    /**
     * The least representable value that is greater than this decimal.
     */
    nextUp: Foundation.Decimal
    /**
     * The greatest representable value that is less than this decimal.
     */
    nextDown: Foundation.Decimal
    /**
     * The IEEE 754 class of this type.
     */
    floatingPointClass: Swift.FloatingPointClassification
    /**
     * A Boolean value indicating whether the representation of this decimal is canonical.
     */
    isCanonical: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal has a negative sign.
     */
    isSignMinus: Swift.Bool
    /**
     * A Boolean value indicating whether this value is zero.
     */
    isZero: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal is subnormal.
     */
    isSubnormal: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal is normal (not zero, subnormal, infinity, or NaN).
     */
    isNormal: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal is zero, subnormal, or normal (not infinity or NaN).
     */
    isFinite: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal is infinity.
     */
    isInfinite: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal is NaN.
     */
    isNaN: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal is a signaling NaN.
     */
    isSignaling: Swift.Bool
    /**
     * A Boolean value indicating whether this decimal is a signaling NaN.
     */
    isSignalingNaN: Swift.Bool
    /**
     * Indicates whether this decimal is equal to the specified one.
     * @paramLabel to
     */
    isEqual(to: Foundation.Decimal): Swift.Bool;
    /**
     * Indicates whether this decimal is less than the specified one.
     * @paramLabel than
     */
    isLess(than: Foundation.Decimal): Swift.Bool;
    /**
     * Indicates whether this decimal is less than or equal to the specified one.
     * @paramLabel _
     */
    isLessThanOrEqualTo(param1: Foundation.Decimal): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this instance should precede the given value in an ascending sort.
     * @paramLabel belowOrEqualTo
     */
    isTotallyOrdered(belowOrEqualTo: Foundation.Decimal): Swift.Bool;
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel strategy
     */
    constructor<S>(param1: S.ParseInput, strategy: S);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel format
     * @paramLabel lenient
     */
    constructor(param1: Swift.String, format: Foundation.Decimal.FormatStyle, lenient: Swift.Bool);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel format
     * @paramLabel lenient
     */
    constructor(param1: Swift.String, format: Foundation.Decimal.FormatStyle.Percent, lenient: Swift.Bool);
    /**
     * Creates a new decimal value by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel format
     * @paramLabel lenient
     */
    constructor(param1: Swift.String, format: Foundation.Decimal.FormatStyle.Currency, lenient: Swift.Bool);
    formatted(): Swift.String;
    /**
     * @paramLabel _
     */
    formatted<S>(param1: S): S.FormatOutput;
}