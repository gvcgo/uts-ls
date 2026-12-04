import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * A simulator device that runs a preview.
 */
export class PreviewDevice{
    /**
     * The corresponding value of the raw type.
     */
    rawValue: Swift.String
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
}