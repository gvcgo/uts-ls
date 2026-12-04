import * as Swift from 'Swift';

export interface SignedNumeric<SignedNumeric> extends Numeric, ExpressibleByIntegerLiteral, AdditiveArithmetic, Equatable{
    /**
     * Replaces this value with its additive inverse.
     */
    negate<SignedNumeric>(): void;
    /**
     * Replaces this value with its additive inverse.
     */
    negate<SignedNumeric>(): void;
}

export namespace SignedNumeric{
    
    
}