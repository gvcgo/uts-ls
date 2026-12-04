import * as Self from 'Self';
import * as Swift from 'Swift';

export interface StringInterpolationProtocol<Self.StringLiteralType>{
    /**
     * Creates an empty instance ready to be filled with string literal content.
     * @paramLabel literalCapacity
     * @paramLabel interpolationCount
     */
    constructor<StringInterpolationProtocol>(literalCapacity: Swift.Int, interpolationCount: Swift.Int);
    /**
     * Appends a literal segment to the interpolation.
     * @paramLabel _
     */
    appendLiteral<StringInterpolationProtocol>(param1: Self.StringLiteralType): void;
}