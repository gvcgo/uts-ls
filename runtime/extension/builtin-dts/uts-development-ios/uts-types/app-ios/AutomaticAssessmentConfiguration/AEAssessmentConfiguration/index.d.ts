export * from "./AutocorrectMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AutomaticAssessmentConfiguration from 'AutomaticAssessmentConfiguration';

/**
 * Configuration information for an assessment session.
 */
export class AEAssessmentConfiguration extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether to allow Autocorrect during an assessment.
     */
    autocorrectMode: AutomaticAssessmentConfiguration.AEAssessmentConfiguration.AutocorrectMode
    /**
     * A Boolean value that indicates whether to allow spell check during an assessment.
     */
    allowsSpellCheck: Swift.Bool
    /**
     * A Boolean value that indicates whether to enable the predictive keyboard during an assessment.
     */
    allowsPredictiveKeyboard: Swift.Bool
    /**
     * A Boolean value that indicates whether to allow keyboard shortcuts during an assessment.
     */
    allowsKeyboardShortcuts: Swift.Bool
    /**
     * A Boolean value that indicates whether to allow Handoff during an assessment.
     */
    allowsActivityContinuation: Swift.Bool
    /**
     * A Boolean value that indicates whether to allow the use of dictation during an assessment.
     */
    allowsDictation: Swift.Bool
    /**
     * A Boolean value that indicates whether to allow the speech-related accessibility features during an assessment.
     */
    allowsAccessibilitySpeech: Swift.Bool
    /**
     * A Boolean value that indicates whether to allow password autofill during an assessment.
     */
    allowsPasswordAutoFill: Swift.Bool
    /**
     * A Boolean value that indicates whether to allow Slide to Type to operate during an assessment.
     */
    allowsContinuousPathKeyboard: Swift.Bool
    constructor();
}