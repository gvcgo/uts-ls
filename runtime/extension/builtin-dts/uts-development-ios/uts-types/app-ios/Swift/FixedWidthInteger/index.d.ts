import * as Self from 'Self';
import * as Swift from 'Swift';

export interface FixedWidthInteger<FixedWidthInteger, Self.Magnitude, Self.Stride> extends LosslessStringConvertible, CustomStringConvertible, BinaryInteger, Strideable, Comparable, Equatable, Numeric, ExpressibleByIntegerLiteral, AdditiveArithmetic, Hashable{
    /**
     * The number of bits used for the underlying binary representation of
 
values of this type.
     */
    /**
     * The maximum representable integer in this type.
     */
    /**
     * The minimum representable integer in this type.
     */
    /**
     * Returns the sum of this value and the given value, along with a Boolean
 
value indicating whether overflow occurred in the operation.
     * @paramLabel _
     */
    addingReportingOverflow<FixedWidthInteger>(param1: FixedWidthInteger): [FixedWidthInteger, Swift.Bool];
    /**
     * Returns the difference obtained by subtracting the given value from this
 
value, along with a Boolean value indicating whether overflow occurred in
 
the operation.
     * @paramLabel _
     */
    subtractingReportingOverflow<FixedWidthInteger>(param1: FixedWidthInteger): [FixedWidthInteger, Swift.Bool];
    /**
     * Returns the product of this value and the given value, along with a
 
Boolean value indicating whether overflow occurred in the operation.
     * @paramLabel by
     */
    multipliedReportingOverflow<FixedWidthInteger>(by: FixedWidthInteger): [FixedWidthInteger, Swift.Bool];
    /**
     * Returns the quotient obtained by dividing this value by the given value,
 
along with a Boolean value indicating whether overflow occurred in the
 
operation.
     * @paramLabel by
     */
    dividedReportingOverflow<FixedWidthInteger>(by: FixedWidthInteger): [FixedWidthInteger, Swift.Bool];
    /**
     * Returns the remainder after dividing this value by the given value, along
 
with a Boolean value indicating whether overflow occurred during division.
     * @paramLabel dividingBy
     */
    remainderReportingOverflow<FixedWidthInteger>(dividingBy: FixedWidthInteger): [FixedWidthInteger, Swift.Bool];
    /**
     * Returns a tuple containing the high and low parts of the result of
 
multiplying this value by the given value.
     * @paramLabel by
     */
    multipliedFullWidth<FixedWidthInteger>(by: FixedWidthInteger): [FixedWidthInteger, Self.Magnitude];
    /**
     * Returns a tuple containing the quotient and remainder obtained by dividing
 
the given value by this value.
     * @paramLabel _
     */
    dividingFullWidth<FixedWidthInteger>(param1: [FixedWidthInteger, Self.Magnitude]): [FixedWidthInteger, FixedWidthInteger];
    /**
     * The number of bits equal to 1 in this value’s binary representation.
     */
    nonzeroBitCount: Swift.Int
    /**
     * The number of leading zeros in this value’s binary representation.
     */
    leadingZeroBitCount: Swift.Int
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel bigEndian
     */
    constructor<FixedWidthInteger>(bigEndian: FixedWidthInteger);
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel littleEndian
     */
    constructor<FixedWidthInteger>(littleEndian: FixedWidthInteger);
    /**
     * The big-endian representation of this integer.
     */
    bigEndian: FixedWidthInteger
    /**
     * The little-endian representation of this integer.
     */
    littleEndian: FixedWidthInteger
    /**
     * A representation of this integer with the byte order swapped.
     */
    byteSwapped: FixedWidthInteger
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel _
     * @paramLabel radix
     */
    constructor<FixedWidthInteger, S>(param1: S, radix: Swift.Int);
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel _
     */
    constructor<FixedWidthInteger>(param1: Swift.String);
    /**
     * The number of bits used for the underlying binary representation of
 
values of this type.
     */
    bitWidth: Swift.Int
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel littleEndian
     */
    constructor<FixedWidthInteger>(littleEndian: FixedWidthInteger);
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel bigEndian
     */
    constructor<FixedWidthInteger>(bigEndian: FixedWidthInteger);
    /**
     * The little-endian representation of this integer.
     */
    littleEndian: FixedWidthInteger
    /**
     * The big-endian representation of this integer.
     */
    bigEndian: FixedWidthInteger
    /**
     * Returns a tuple containing the high and low parts of the result of
 
multiplying this value by the given value.
     * @paramLabel by
     */
    multipliedFullWidth<FixedWidthInteger>(by: FixedWidthInteger): [FixedWidthInteger, Self.Magnitude];
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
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
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel _
     */
    constructor<FixedWidthInteger, T>(param1: T);
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel exactly
     */
    constructor<FixedWidthInteger, T>(exactly: T);
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel clamping
     */
    constructor<FixedWidthInteger, Other>(clamping: Other);
    /**
     * Creates an integer from its little-endian representation, changing the
 
byte order if necessary.
     * @paramLabel truncatingIfNeeded
     */
    constructor<FixedWidthInteger, T>(truncatingIfNeeded: T);
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
}

export namespace FixedWidthInteger{
    export var bitWidth: Swift.Int
    export var max: FixedWidthInteger
    export var min: FixedWidthInteger
    export function &>><FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): FixedWidthInteger;
    export function &>>=<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): void;
    export function &<<<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): FixedWidthInteger;
    export function &<<=<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): void;
    export function &>><FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): FixedWidthInteger;
    export function &>><FixedWidthInteger, Other>(param1: FixedWidthInteger, param2: Other): FixedWidthInteger;
    export function &>>=<FixedWidthInteger, Other>(param1: FixedWidthInteger, param2: Other): void;
    export function &<<<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): FixedWidthInteger;
    export function &<<<FixedWidthInteger, Other>(param1: FixedWidthInteger, param2: Other): FixedWidthInteger;
    export function &<<=<FixedWidthInteger, Other>(param1: FixedWidthInteger, param2: Other): void;
    export function random<FixedWidthInteger, T>(_in: Swift.Range<FixedWidthInteger>, using: T): FixedWidthInteger;
    export function random<FixedWidthInteger>(_in: Swift.Range<FixedWidthInteger>): FixedWidthInteger;
    export function random<FixedWidthInteger, T>(_in: Swift.ClosedRange<FixedWidthInteger>, using: T): FixedWidthInteger;
    export function random<FixedWidthInteger>(_in: Swift.ClosedRange<FixedWidthInteger>): FixedWidthInteger;
    
    
    export function >>=<FixedWidthInteger, Other>(param1: FixedWidthInteger, param2: Other): void;
    
    export function <<=<FixedWidthInteger, Other>(param1: FixedWidthInteger, param2: Other): void;
    export function &+<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): FixedWidthInteger;
    export function &+=<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): void;
    export function &-<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): FixedWidthInteger;
    export function &-=<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): void;
    export function &*<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): FixedWidthInteger;
    export function &*=<FixedWidthInteger>(param1: FixedWidthInteger, param2: FixedWidthInteger): void;
}