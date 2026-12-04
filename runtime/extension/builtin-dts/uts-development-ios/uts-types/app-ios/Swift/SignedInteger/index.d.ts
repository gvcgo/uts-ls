import * as Swift from 'Swift';

export interface SignedInteger<SignedInteger> extends SignedNumeric, Numeric, ExpressibleByIntegerLiteral, AdditiveArithmetic, Equatable, BinaryInteger, Strideable, Comparable, Hashable, CustomStringConvertible{
    /**
     * @paramLabel _
     */
    constructor<SignedInteger, T>(param1: T);
    /**
     * @paramLabel exactly
     */
    constructor<SignedInteger, T>(exactly: T);
    /**
     * The maximum representable integer in this type.
     */
    /**
     * The minimum representable integer in this type.
     */
    /**
     * @paramLabel of
     */
    isMultiple<SignedInteger>(of: SignedInteger): Swift.Bool;
}

export namespace SignedInteger{
    export var isSigned: Swift.Bool
    export var max: SignedInteger
    export var min: SignedInteger
}