import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that represents the kind of progress.
 */
export class ProgressKind{
    /**
     * Creates a new kind of progress using the raw value of a string you specify.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a new kind of progress using the raw value of a string you specify.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The value that indicates that the progress is tracking a file operation.
     */
    static file: Foundation.ProgressKind
}