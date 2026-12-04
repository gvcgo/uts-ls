import * as Swift from 'Swift';

export interface UnsignedInteger<UnsignedInteger> extends BinaryInteger, Strideable, Comparable, Equatable, Numeric, ExpressibleByIntegerLiteral, AdditiveArithmetic, Hashable, CustomStringConvertible{
    /**
     * The magnitude of this value.
     */
    magnitude: UnsignedInteger
    /**
     * @paramLabel _
     */
    constructor<UnsignedInteger, T>(param1: T);
    /**
     * @paramLabel exactly
     */
    constructor<UnsignedInteger, T>(exactly: T);
    /**
     * The maximum representable integer in this type.
     */
    /**
     * The minimum representable integer in this type.
     */
}

export namespace UnsignedInteger{
    export var isSigned: Swift.Bool
    export var max: UnsignedInteger
    export var min: UnsignedInteger
}