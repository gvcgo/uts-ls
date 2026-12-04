import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A base implementation of the text-input tokenizer protocol.
 */
export class UITextInputStringTokenizer extends ObjectiveC.NSObject{
    /**
     * Returns an object initialized with the document object that directly communicates with the text input system.
     * @paramLabel textInput
     */
    constructor(textInput: UIKit.UIResponder);
    /**
     * Returns an object initialized with the document object that directly communicates with the text input system.
     */
    constructor();
}