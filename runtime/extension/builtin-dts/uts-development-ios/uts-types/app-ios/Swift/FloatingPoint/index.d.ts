import * as Self from 'Self';
import * as Swift from 'Swift';

export interface FloatingPoint<FloatingPoint = Self.Magnitude, Self.Exponent> extends Strideable, Comparable, Equatable, SignedNumeric, Numeric, ExpressibleByIntegerLiteral, AdditiveArithmetic, Hashable{
    /**
     * Creates a new floating-point value using the sign of one value and the
 
magnitude of another.
     * @paramLabel sign
     * @paramLabel exponent
     * @paramLabel significand
     */
    constructor<FloatingPoint>(sign: Swift.FloatingPointSign, exponent: Self.Exponent, significand: FloatingPoint);
    /**
     * Creates a new floating-point value using the sign of one value and the
 
magnitude of another.
     * @paramLabel signOf
     * @paramLabel magnitudeOf
     */
    constructor<FloatingPoint>(signOf: FloatingPoint, magnitudeOf: FloatingPoint);
    /**
     * Creates a new floating-point value using the sign of one value and the
 
magnitude of another.
     * @paramLabel _
     */
    constructor<FloatingPoint>(param1: Swift.Int);
    /**
     * Creates a new floating-point value using the sign of one value and the
 
magnitude of another.
     * @paramLabel _
     */
    constructor<FloatingPoint, Source>(param1: Source);
    /**
     * Creates a new floating-point value using the sign of one value and the
 
magnitude of another.
     * @paramLabel exactly
     */
    constructor<FloatingPoint, Source>(exactly: Source);
    /**
     * The radix, or base of exponentiation, for a floating-point type.
     */
    /**
     * A quiet NaN (“not a number”).
     */
    /**
     * A signaling NaN (“not a number”).
     */
    /**
     * Positive infinity.
     */
    /**
     * The greatest finite number representable by this type.
     */
    /**
     * The 
, approximately equal to 3.14159.
     */
    /**
     * The unit in the last place of this value.
     */
    ulp: FloatingPoint
    /**
     * The unit in the last place of 1.0.
     */
    /**
     * The least positive normal number.
     */
    /**
     * The least positive number.
     */
    /**
     * The sign of the floating-point value.
     */
    sign: Swift.FloatingPointSign
    /**
     * The exponent of the floating-point value.
     */
    exponent: Self.Exponent
    /**
     * The significand of the floating-point value.
     */
    significand: FloatingPoint
    /**
     * Replaces this value with its additive inverse.
     */
    negate<FloatingPoint>(): void;
    /**
     * Returns the remainder of this value divided by the given value.
     * @paramLabel dividingBy
     */
    remainder<FloatingPoint>(dividingBy: FloatingPoint): FloatingPoint;
    /**
     * Replaces this value with the remainder of itself divided by the given
 
value.
     * @paramLabel dividingBy
     */
    formRemainder<FloatingPoint>(dividingBy: FloatingPoint): void;
    /**
     * Returns the remainder of this value divided by the given value using
 
truncating division.
     * @paramLabel dividingBy
     */
    truncatingRemainder<FloatingPoint>(dividingBy: FloatingPoint): FloatingPoint;
    /**
     * Replaces this value with the remainder of itself divided by the given
 
value using truncating division.
     * @paramLabel dividingBy
     */
    formTruncatingRemainder<FloatingPoint>(dividingBy: FloatingPoint): void;
    /**
     * Returns the square root of the value, rounded to a representable value.
     */
    squareRoot<FloatingPoint>(): FloatingPoint;
    /**
     * Replaces this value with its square root, rounded to a representable
 
value.
     */
    formSquareRoot<FloatingPoint>(): void;
    /**
     * Returns the result of adding the product of the two given values to this
 
value, computed without intermediate rounding.
     * @paramLabel _
     * @paramLabel _
     */
    addingProduct<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    /**
     * Adds the product of the two given values to this value in place, computed
 
without intermediate rounding.
     * @paramLabel _
     * @paramLabel _
     */
    addProduct<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): void;
    /**
     * Returns the lesser of the two given values.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the greater of the two given values.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the value with lesser magnitude.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the value with greater magnitude.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns this value rounded to an integral value using the specified
 
rounding rule.
     * @paramLabel _
     */
    rounded<FloatingPoint>(param1: Swift.FloatingPointRoundingRule): FloatingPoint;
    /**
     * Rounds the value to an integral value using the specified rounding rule.
     * @paramLabel _
     */
    round<FloatingPoint>(param1: Swift.FloatingPointRoundingRule): void;
    /**
     * The least representable value that compares greater than this value.
     */
    nextUp: FloatingPoint
    /**
     * The greatest representable value that compares less than this value.
     */
    nextDown: FloatingPoint
    /**
     * Returns a Boolean value indicating whether this instance is equal to the
 
given value.
     * @paramLabel to
     */
    isEqual<FloatingPoint>(to: FloatingPoint): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this instance is less than the
 
given value.
     * @paramLabel than
     */
    isLess<FloatingPoint>(than: FloatingPoint): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this instance is less than or
 
equal to the given value.
     * @paramLabel _
     */
    isLessThanOrEqualTo<FloatingPoint>(param1: FloatingPoint): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this instance should precede
 
or tie positions with the given value in an ascending sort.
     * @paramLabel belowOrEqualTo
     */
    isTotallyOrdered<FloatingPoint>(belowOrEqualTo: FloatingPoint): Swift.Bool;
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
     * The classification of this value.
     */
    floatingPointClass: Swift.FloatingPointClassification
    /**
     * A Boolean value indicating whether the instance’s representation is in
 
its canonical form.
     */
    isCanonical: Swift.Bool
    /**
     * The unit in the last place of 1.0.
     */
    /**
     * Returns this value rounded to an integral value using the specified
 
rounding rule.
     * @paramLabel _
     */
    rounded<FloatingPoint>(param1: Swift.FloatingPointRoundingRule): FloatingPoint;
    /**
     * Returns this value rounded to an integral value using the specified
 
rounding rule.
     */
    rounded<FloatingPoint>(): FloatingPoint;
    /**
     * Rounds the value to an integral value using the specified rounding rule.
     */
    round<FloatingPoint>(): void;
    /**
     * The greatest representable value that compares less than this value.
     */
    nextDown: FloatingPoint
    /**
     * Returns the remainder of this value divided by the given value using
 
truncating division.
     * @paramLabel dividingBy
     */
    truncatingRemainder<FloatingPoint>(dividingBy: FloatingPoint): FloatingPoint;
    /**
     * Returns the remainder of this value divided by the given value.
     * @paramLabel dividingBy
     */
    remainder<FloatingPoint>(dividingBy: FloatingPoint): FloatingPoint;
    /**
     * Returns the square root of the value, rounded to a representable value.
     */
    squareRoot<FloatingPoint>(): FloatingPoint;
    /**
     * Returns the result of adding the product of the two given values to this
 
value, computed without intermediate rounding.
     * @paramLabel _
     * @paramLabel _
     */
    addingProduct<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    /**
     * Returns the lesser of the two given values.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the greater of the two given values.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the value with lesser magnitude.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the value with greater magnitude.
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * The classification of this value.
     */
    floatingPointClass: Swift.FloatingPointClassification
}

export namespace FloatingPoint{
    export var radix: Swift.Int
    export var nan: FloatingPoint
    export var signalingNaN: FloatingPoint
    export var infinity: FloatingPoint
    export var greatestFiniteMagnitude: FloatingPoint
    export var pi: FloatingPoint
    export var ulpOfOne: FloatingPoint
    export var leastNormalMagnitude: FloatingPoint
    export var leastNonzeroMagnitude: FloatingPoint
    
    
    
    
    
    
    
    
    
    export function minimum<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    export function maximum<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    export function minimumMagnitude<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    export function maximumMagnitude<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    
    
    
    
    
    export var ulpOfOne: FloatingPoint
    export function minimum<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    export function maximum<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    export function minimumMagnitude<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
    export function maximumMagnitude<FloatingPoint>(param1: FloatingPoint, param2: FloatingPoint): FloatingPoint;
}