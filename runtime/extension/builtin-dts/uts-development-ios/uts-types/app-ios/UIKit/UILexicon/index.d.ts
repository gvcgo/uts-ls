import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A read-only array of term pairs, each in a lexicon entry object, for a custom keyboard.
 */
export class UILexicon extends ObjectiveC.NSObject{
    /**
     * A read-only array of term pairs for use by a custom keyboard.
     */
    entries: UIKit.UILexiconEntry[]
    constructor();
}