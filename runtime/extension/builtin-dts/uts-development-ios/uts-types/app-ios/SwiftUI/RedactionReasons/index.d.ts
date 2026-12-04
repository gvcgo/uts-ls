import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * The reasons to apply a redaction to data displayed on screen.
 */
export class RedactionReasons{
    /**
     * The raw value.
     */
    rawValue: Swift.Int
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    /**
     * Displayed data should appear as generic placeholders.
     */
    static placeholder: SwiftUI.RedactionReasons
    /**
     * Displayed data should be obscured to protect private information.
     */
    static privacy: SwiftUI.RedactionReasons
}