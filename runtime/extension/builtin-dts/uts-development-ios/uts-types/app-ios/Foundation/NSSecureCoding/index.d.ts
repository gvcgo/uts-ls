import * as Swift from 'Swift';

/**
 * A protocol that enables encoding and decoding in a manner that is robust against object substitution attacks.
 */
export interface NSSecureCoding<NSSecureCoding> extends NSCoding{
    /**
     * A Boolean value that indicates whether or not the class supports secure coding.
     */
}

export namespace NSSecureCoding{
    export var supportsSecureCoding: Swift.Bool
}