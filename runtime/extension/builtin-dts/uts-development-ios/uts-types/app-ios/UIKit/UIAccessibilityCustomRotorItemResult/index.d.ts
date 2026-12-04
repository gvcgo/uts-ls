import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A target element that a custom rotor references.
 */
export class UIAccessibilityCustomRotorItemResult extends ObjectiveC.NSObject{
    /**
     * Creates a rotor item result from the specified target element and text range. 
     * @paramLabel targetElement
     * @paramLabel targetRange
     */
    constructor(targetElement: ObjectiveC.NSObjectProtocol, targetRange: UIKit.UITextRange);
    /**
     * The target element of the rotor.
     */
    targetElement: ObjectiveC.NSObjectProtocol
    /**
     * The text range (if any) of the target element. 
     */
    targetRange: UIKit.UITextRange
    /**
     * Creates a rotor item result from the specified target element and text range. 
     */
    constructor();
}