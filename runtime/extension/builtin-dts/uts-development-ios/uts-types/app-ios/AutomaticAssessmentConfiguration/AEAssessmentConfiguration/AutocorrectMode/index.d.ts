import * as Swift from 'Swift';
import * as AutomaticAssessmentConfiguration from 'AutomaticAssessmentConfiguration';

export namespace AEAssessmentConfiguration{
    /**
     * The set of autocorrect features that you can enable during an assessment.
     */
    export class AutocorrectMode{
        /**
         * Creates a new mode instance.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A mode in which autocorrect checks for spelling as the user types.
         */
        static spelling: AutomaticAssessmentConfiguration.AEAssessmentConfiguration.AutocorrectMode
        /**
         * A mode in which autocorrect checks punctuation as the user types.
         */
        static punctuation: AutomaticAssessmentConfiguration.AEAssessmentConfiguration.AutocorrectMode
    }
}