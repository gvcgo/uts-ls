import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * Represents a string literal with interpolations while it is being built up.
 */
export class DefaultStringInterpolation{
    /**
     * Creates a string interpolation with storage pre-sized for a literal
 
with the indicated attributes.
     * @paramLabel literalCapacity
     * @paramLabel interpolationCount
     */
    constructor(literalCapacity: Swift.Int, interpolationCount: Swift.Int);
    /**
     * Appends a literal segment of a string interpolation.
     * @paramLabel _
     */
    appendLiteral(param1: Swift.String): void;
    /**
     * @paramLabel _
     */
    appendInterpolation<T>(param1: T): void;
    /**
     * @paramLabel _
     */
    appendInterpolation<T>(param1: T): void;
    /**
     * @paramLabel _
     */
    appendInterpolation<T>(param1: T): void;
    /**
     * @paramLabel _
     */
    appendInterpolation<T>(param1: T): void;
    /**
     * @paramLabel _
     */
    appendInterpolation(param1: Any.Type): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * Appends the given string to the stream.
     * @paramLabel _
     */
    write(param1: Swift.String): void;
}