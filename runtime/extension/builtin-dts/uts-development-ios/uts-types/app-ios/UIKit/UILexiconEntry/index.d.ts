import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A read-only term pair, available within a lexicon object, for a custom keyboard.
 */
export class UILexiconEntry extends ObjectiveC.NSObject{
    /**
     * Text to be inserted into a text input object by a custom keyboard, corresponding to the user input value in the same lexicon entry.
     */
    documentText: Swift.String
    /**
     * Text to match, during user input, to provide appropriate output to a text document from the document text value in the same lexicon entry.
     */
    userInput: Swift.String
    constructor();
}