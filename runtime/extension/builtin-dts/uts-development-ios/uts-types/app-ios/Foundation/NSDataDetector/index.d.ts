import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A specialized regular expression object that matches natural language text for predefined data patterns.
 */
export class NSDataDetector extends Foundation.NSRegularExpression{
    /**
     * Initializes and returns a data detector instance.
     * @paramLabel types
     */
    constructor(types: Swift.UInt64);
    /**
     * Returns the checking types for the data detector.
     */
    checkingTypes: Swift.UInt64
    /**
     * Initializes and returns a data detector instance.
     * @paramLabel pattern
     * @paramLabel options
     */
    constructor(pattern: Swift.String, options: Foundation.NSRegularExpression.Options);
    /**
     * Initializes and returns a data detector instance.
     */
    constructor();
}