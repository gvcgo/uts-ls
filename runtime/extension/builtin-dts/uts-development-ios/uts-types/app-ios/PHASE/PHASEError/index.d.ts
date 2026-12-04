export * from "./Code"

import * as Swift from 'Swift';
import * as PHASE from 'PHASE';
import * as Foundation from 'Foundation';

/**
 * An error that PHASE reports.
 */
export class PHASEError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A unique error domain for the framework.
     */
    static errorDomain: Swift.String
    /**
     * An error that indicates the engine failed to initialize.
     */
    static initializeFailed: PHASE.PHASEError.Code
    /**
     * An error that indicates an object is invalid in a specific context.
     */
    static invalidObject: PHASE.PHASEError.Code
}