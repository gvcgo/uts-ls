export * from "./CalculationError"
export * from "./RoundingMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object for representing and performing arithmetic on base-10 numbers that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSDecimalNumber extends Foundation.NSNumber{
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel mantissa
     * @paramLabel exponent
     * @paramLabel isNegative
     */
    constructor(mantissa: Swift.UInt64, exponent: Swift.Int16, isNegative: Swift.Bool);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel decimal
     */
    constructor(decimal: Foundation.Decimal);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel string
     * @paramLabel locale
     */
    constructor(_string: Swift.String, locale: any);
    /**
     * Returns a string representation of the decimal number appropriate for the specified locale.
     * @paramLabel withLocale
     */
    description(withLocale: any): Swift.String;
    /**
     * The decimal number’s value, expressed as an 
 structure.
     */
    decimalValue: Foundation.Decimal
    /**
     * A decimal number equivalent to the number 0.0.
     */
    static zero: Foundation.NSDecimalNumber
    /**
     * A decimal number equivalent to the number 1.0.
     */
    static one: Foundation.NSDecimalNumber
    /**
     * Returns the smallest possible value of a decimal number.
     */
    static minimum: Foundation.NSDecimalNumber
    /**
     * Returns the largest possible value of a decimal number.
     */
    static maximum: Foundation.NSDecimalNumber
    /**
     * A decimal number that specifies no number.
     */
    static notANumber: Foundation.NSDecimalNumber
    /**
     * Adds this number to another given number using the specified behavior.
     * @paramLabel _
     */
    adding(param1: Foundation.NSDecimalNumber): Foundation.NSDecimalNumber;
    /**
     * Adds this number to another given number using the specified behavior.
     * @paramLabel _
     * @paramLabel withBehavior
     */
    adding(param1: Foundation.NSDecimalNumber, withBehavior: Foundation.NSDecimalNumberBehaviors): Foundation.NSDecimalNumber;
    /**
     * Subtracts this a given number from this one using the specified behavior.
     * @paramLabel _
     */
    subtracting(param1: Foundation.NSDecimalNumber): Foundation.NSDecimalNumber;
    /**
     * Subtracts this a given number from this one using the specified behavior.
     * @paramLabel _
     * @paramLabel withBehavior
     */
    subtracting(param1: Foundation.NSDecimalNumber, withBehavior: Foundation.NSDecimalNumberBehaviors): Foundation.NSDecimalNumber;
    /**
     * Multiplies the number by 10 raised to the given power using the specified behavior.
     * @paramLabel by
     */
    multiplying(by: Foundation.NSDecimalNumber): Foundation.NSDecimalNumber;
    /**
     * Multiplies the number by 10 raised to the given power using the specified behavior.
     * @paramLabel by
     * @paramLabel withBehavior
     */
    multiplying(by: Foundation.NSDecimalNumber, withBehavior: Foundation.NSDecimalNumberBehaviors): Foundation.NSDecimalNumber;
    /**
     * Divides this number by another given number using the specified behavior.
     * @paramLabel by
     */
    dividing(by: Foundation.NSDecimalNumber): Foundation.NSDecimalNumber;
    /**
     * Divides this number by another given number using the specified behavior.
     * @paramLabel by
     * @paramLabel withBehavior
     */
    dividing(by: Foundation.NSDecimalNumber, withBehavior: Foundation.NSDecimalNumberBehaviors): Foundation.NSDecimalNumber;
    /**
     * Raises the number to a given power using the specified behavior.
     * @paramLabel toPower
     */
    raising(toPower: Swift.Int): Foundation.NSDecimalNumber;
    /**
     * Raises the number to a given power using the specified behavior.
     * @paramLabel toPower
     * @paramLabel withBehavior
     */
    raising(toPower: Swift.Int, withBehavior: Foundation.NSDecimalNumberBehaviors): Foundation.NSDecimalNumber;
    /**
     * Multiplies the number by 10 raised to the given power using the specified behavior.
     * @paramLabel byPowerOf10
     */
    multiplying(byPowerOf10: Swift.Int16): Foundation.NSDecimalNumber;
    /**
     * Multiplies the number by 10 raised to the given power using the specified behavior.
     * @paramLabel byPowerOf10
     * @paramLabel withBehavior
     */
    multiplying(byPowerOf10: Swift.Int16, withBehavior: Foundation.NSDecimalNumberBehaviors): Foundation.NSDecimalNumber;
    /**
     * Returns a rounded version of the decimal number using the specified rounding behavior.
     * @paramLabel accordingToBehavior
     */
    rounding(accordingToBehavior: Foundation.NSDecimalNumberBehaviors): Foundation.NSDecimalNumber;
    /**
     * Compares this decimal number and another.
     * @paramLabel _
     */
    compare(param1: Foundation.NSNumber): Foundation.ComparisonResult;
    /**
     * The way arithmetic methods round off and handle error conditions.
     */
    static defaultBehavior: Foundation.NSDecimalNumberBehaviors
    /**
     * A C string containing the Objective-C type for the data contained in the decimal number object.
     */
    objCType: Swift.UnsafePointer<Swift.Int8>
    /**
     * The decimal number’s closest approximate 
 value.
     */
    doubleValue: Swift.Double
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Int8);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.UInt8);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Int16);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.UInt16);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Int32);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.UInt32);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Int64);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.UInt64);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Float);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Double);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Bool);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.Int);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel value
     */
    constructor(value: Swift.UInt);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     * @paramLabel bytes
     * @paramLabel objCType
     */
    constructor(bytes: Swift.UnsafeRawPointer, objCType: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Initializes a decimal number so that its value is equivalent to that in a given numeric string, interpreted using a given locale.
     */
    constructor();
}