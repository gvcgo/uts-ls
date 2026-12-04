import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object wrapper for primitive scalar numeric values.
 */
export class NSNumber extends Foundation.NSValue{
    /**
     * Create an instance initialized to 
.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Int8);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.UInt8);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Int16);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.UInt16);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Int32);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.UInt32);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Int64);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.UInt64);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Float);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Double);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Bool);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.Int);
    /**
     * Create an instance initialized to 
.
     * @paramLabel value
     */
    constructor(value: Swift.UInt);
    /**
     * The number object's value expressed as a 
.
     */
    int8Value: Swift.Int8
    /**
     * The number object's value expressed as an unsigned 
, converted as necessary.
     */
    uint8Value: Swift.UInt8
    /**
     * The number object's value expressed as a 
, converted as necessary.
     */
    int16Value: Swift.Int16
    /**
     * The number object's value expressed as an unsigned 
, converted as necessary.
     */
    uint16Value: Swift.UInt16
    /**
     * The number object's value expressed as an 
, converted as necessary.
     */
    int32Value: Swift.Int32
    /**
     * The number object's value expressed as an unsigned 
, converted as necessary.
     */
    uint32Value: Swift.UInt32
    /**
     * The number object’s value expressed as a 
, converted as necessary.
     */
    int64Value: Swift.Int64
    /**
     * The number object’s value expressed as an unsigned 
, converted as necessary.
     */
    uint64Value: Swift.UInt64
    /**
     * The number object's value expressed as a 
, converted as necessary.
     */
    floatValue: Swift.Float
    /**
     * The number object's value expressed as a 
, converted as necessary.
     */
    doubleValue: Swift.Double
    /**
     * The number object's value expressed as a Boolean value.
     */
    boolValue: Swift.Bool
    /**
     * The number object's value expressed as an 
 object, converted as necessary.
     */
    intValue: Swift.Int
    /**
     * The number object's value expressed as an 
 object, converted as necessary.
     */
    uintValue: Swift.UInt
    /**
     * The number object's value expressed as a human-readable string.
     */
    stringValue: Swift.String
    /**
     * Returns an 
 value that indicates whether the number object’s value is greater than, equal to, or less than a given number.
     * @paramLabel _
     */
    compare(param1: Foundation.NSNumber): Foundation.ComparisonResult;
    /**
     * Returns a Boolean value that indicates whether the number object’s value and a given number are equal. 
     * @paramLabel to
     */
    isEqual(to: Foundation.NSNumber): Swift.Bool;
    /**
     * Returns a string that represents the contents of the number object for a given locale.
     * @paramLabel withLocale
     */
    description(withLocale: any): Swift.String;
    /**
     * Create an instance initialized to 
.
     * @paramLabel bytes
     * @paramLabel objCType
     */
    constructor(bytes: Swift.UnsafeRawPointer, objCType: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Create an instance initialized to 
.
     */
    constructor();
    /**
     * The number object's value expressed as an 
 structure.
     */
    decimalValue: Foundation.Decimal
    /**
     * Create an instance initialized to 
.
     * @paramLabel integerLiteral
     */
    constructor(integerLiteral: Swift.Int);
    /**
     * Create an instance initialized to 
.
     * @paramLabel floatLiteral
     */
    constructor(floatLiteral: Swift.Double);
    /**
     * Create an instance initialized to 
.
     * @paramLabel booleanLiteral
     */
    constructor(booleanLiteral: Swift.Bool);
}