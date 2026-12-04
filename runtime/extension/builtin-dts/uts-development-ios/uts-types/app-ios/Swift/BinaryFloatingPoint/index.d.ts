import * as Self from 'Self';
import * as Swift from 'Swift';

export interface BinaryFloatingPoint<BinaryFloatingPoint, Self.RawExponent, Self.RawSignificand> extends FloatingPoint, Strideable, Comparable, Equatable, SignedNumeric, Numeric, ExpressibleByIntegerLiteral, AdditiveArithmetic, Hashable, ExpressibleByFloatLiteral{
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel sign
     * @paramLabel exponentBitPattern
     * @paramLabel significandBitPattern
     */
    constructor<BinaryFloatingPoint>(sign: Swift.FloatingPointSign, exponentBitPattern: Self.RawExponent, significandBitPattern: Self.RawSignificand);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel _
     */
    constructor<BinaryFloatingPoint>(param1: Swift.Float);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel _
     */
    constructor<BinaryFloatingPoint>(param1: Swift.Double);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel _
     */
    constructor<BinaryFloatingPoint, Source>(param1: Source);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel exactly
     */
    constructor<BinaryFloatingPoint, Source>(exactly: Source);
    /**
     * The number of bits used to represent the type’s exponent.
     */
    /**
     * The available number of fractional significand bits.
     */
    /**
     * The raw encoding of the value’s exponent field.
     */
    exponentBitPattern: Self.RawExponent
    /**
     * The raw encoding of the value’s significand field.
     */
    significandBitPattern: Self.RawSignificand
    /**
     * The floating-point value with the same sign and exponent as this value,
 
but with a significand of 1.0.
     */
    binade: BinaryFloatingPoint
    /**
     * The number of bits required to represent the value’s significand.
     */
    significandWidth: Swift.Int
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel signOf
     * @paramLabel magnitudeOf
     */
    constructor<BinaryFloatingPoint>(signOf: BinaryFloatingPoint, magnitudeOf: BinaryFloatingPoint);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel _
     */
    constructor<BinaryFloatingPoint, Source>(param1: Source);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel exactly
     */
    constructor<BinaryFloatingPoint, Source>(exactly: Source);
    /**
     * @paramLabel belowOrEqualTo
     */
    isTotallyOrdered<BinaryFloatingPoint>(belowOrEqualTo: BinaryFloatingPoint): Swift.Bool;
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel _
     */
    constructor<BinaryFloatingPoint, Source, Self.RawSignificand>(param1: Source);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel exactly
     */
    constructor<BinaryFloatingPoint, Source, Self.RawSignificand>(exactly: Source);
    /**
     * Returns a random value within the specified range.
     * @paramLabel in
     * @paramLabel using
     */
    /**
     * Returns a random value within the specified range.
     * @paramLabel in
     */
    /**
     * Returns a random value within the specified range.
     * @paramLabel in
     * @paramLabel using
     */
    /**
     * Returns a random value within the specified range.
     * @paramLabel in
     */
}

export namespace BinaryFloatingPoint{
    export var exponentBitCount: Swift.Int
    export var significandBitCount: Swift.Int
    export var radix: Swift.Int
    export function random<BinaryFloatingPoint, T, Self.RawSignificand>(_in: Swift.Range<BinaryFloatingPoint>, using: T): BinaryFloatingPoint;
    export function random<BinaryFloatingPoint, Self.RawSignificand>(_in: Swift.Range<BinaryFloatingPoint>): BinaryFloatingPoint;
    export function random<BinaryFloatingPoint, T, Self.RawSignificand>(_in: Swift.ClosedRange<BinaryFloatingPoint>, using: T): BinaryFloatingPoint;
    export function random<BinaryFloatingPoint, Self.RawSignificand>(_in: Swift.ClosedRange<BinaryFloatingPoint>): BinaryFloatingPoint;
}