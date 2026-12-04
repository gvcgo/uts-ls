import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * The abstract superclass for all feedback generators.
 */
export class UIFeedbackGenerator extends ObjectiveC.NSObject{
    /**
     * Prepares the generator to trigger feedback.
     */
    prepare(): void;
    constructor();
}