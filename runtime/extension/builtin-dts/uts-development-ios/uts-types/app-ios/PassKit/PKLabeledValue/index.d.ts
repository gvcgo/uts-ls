import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that can represent a detail about a payment card or other item.
 */
export class PKLabeledValue extends ObjectiveC.NSObject{
    /**
     * Instantiates a new labeled value object with the specified label and value strings.
     * @paramLabel label
     * @paramLabel value
     */
    constructor(label: Swift.String, value: Swift.String);
    /**
     * A string that contains the label for the value.
     */
    label: Swift.String
    /**
     * A string that contains the value associated with a label.
     */
    value: Swift.String
    /**
     * Instantiates a new labeled value object with the specified label and value strings.
     */
    constructor();
}