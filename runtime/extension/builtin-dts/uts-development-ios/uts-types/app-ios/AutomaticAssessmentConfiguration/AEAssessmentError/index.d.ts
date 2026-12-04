export * from "./Code"

import * as Swift from 'Swift';
import * as AutomaticAssessmentConfiguration from 'AutomaticAssessmentConfiguration';
import * as Foundation from 'Foundation';

/**
 * Errors issued by an assessment session to its delegate.
 */
export class AEAssessmentError{
    _nsError: Foundation.NSError
    /**
     * Creates a new assessment session error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain that the framework uses when issuing errors.
     */
    static errorDomain: Swift.String
    /**
     * The session encountered an unknown error.
     */
    static unknown: AutomaticAssessmentConfiguration.AEAssessmentError.Code
    static unsupportedPlatform: AutomaticAssessmentConfiguration.AEAssessmentError.Code
}