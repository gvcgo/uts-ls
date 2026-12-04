import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that represents the textual interpretation of a spoken phrase that the user dictates.
 */
export class UIDictationPhrase extends ObjectiveC.NSObject{
    /**
     * The most likely textual interpretation of a dictated phrase.
     */
    text: Swift.String
    /**
     * An array of alternative textual interpretations of a dictated phrase.
     */
    alternativeInterpretations: Swift.String[]
    constructor();
}