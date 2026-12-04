import * as Self from 'Self';
import * as Swift from 'Swift';

export interface BinaryInteger<BinaryInteger, Self.Magnitude, Self.Words> extends Strideable, Comparable, Equatable, Numeric, ExpressibleByIntegerLiteral, AdditiveArithmetic, Hashable, CustomStringConvertible{
    /**
     * A Boolean value indicating whether this type is a signed integer type.
     */
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel exactly
     */
    constructor<BinaryInteger, T>(exactly: T);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel _
     */
    constructor<BinaryInteger, T>(param1: T);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel _
     */
    constructor<BinaryInteger, T>(param1: T);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel truncatingIfNeeded
     */
    constructor<BinaryInteger, T>(truncatingIfNeeded: T);
    /**
     * Initialize an instance by parsing 
 with the given 
.
     * @paramLabel clamping
     */
    constructor<BinaryInteger, T>(clamping: T);
    /**
     * A collection containing the words of this value’s binary
 
representation, in order from the least significant to most significant.
     */
    words: Self.Words
    /**
     * The number of bits in the current binary representation of this value.
     */
    bitWidth: Swift.Int
    /**
     * The number of trailing zeros in this value’s binary representation.
     */
    trailingZeroBitCount: Swift.Int
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the quotient and remainder of this value divided by the given
 
value.
     * @paramLabel dividingBy
     */
    quotientAndRemainder<BinaryInteger>(dividingBy: BinaryInteger): [BinaryInteger, BinaryInteger];
    /**
     * Returns 
 if this value is a multiple of the given value, and 
 
otherwise.
     * @paramLabel of
     */
    isMultiple<BinaryInteger>(of: BinaryInteger): Swift.Bool;
    /**
     * Returns 
 if this value is negative and 
 if it’s positive;
 
otherwise, 
.
     */
    signum<BinaryInteger>(): BinaryInteger;
    /**
     * Initialize an instance by parsing 
 with the given 
.
     */
    constructor<BinaryInteger>();
    /**
     * Returns 
 if this value is negative and 
 if it’s positive;
 
otherwise, 
.
     */
    signum<BinaryInteger>(): BinaryInteger;
    /**
     * Returns the quotient and remainder of this value divided by the given
 
value.
     * @paramLabel dividingBy
     */
    quotientAndRemainder<BinaryInteger>(dividingBy: BinaryInteger): [BinaryInteger, BinaryInteger];
    /**
     * Returns 
 if this value is a multiple of the given value, and 
 
otherwise.
     * @paramLabel of
     */
    isMultiple<BinaryInteger>(of: BinaryInteger): Swift.Bool;
    description: Swift.String
    /**
     * @paramLabel to
     */
    distance<BinaryInteger>(to: BinaryInteger): Swift.Int;
    /**
     * @paramLabel by
     */
    advanced<BinaryInteger>(by: Swift.Int): BinaryInteger;
}

export namespace BinaryInteger{
    export var isSigned: Swift.Bool
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    export function >>=<BinaryInteger, RHS>(param1: BinaryInteger, param2: RHS): void;
    
    export function <<=<BinaryInteger, RHS>(param1: BinaryInteger, param2: RHS): void;
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}