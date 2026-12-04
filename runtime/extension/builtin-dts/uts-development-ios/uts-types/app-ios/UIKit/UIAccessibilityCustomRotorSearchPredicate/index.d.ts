import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * The search parameters that help determine the next matching custom rotor item result.
 */
export class UIAccessibilityCustomRotorSearchPredicate extends ObjectiveC.NSObject{
    /**
     * The current element of the search. 
     */
    currentItem: UIKit.UIAccessibilityCustomRotorItemResult
    /**
     * The direction in which to search. 
     */
    searchDirection: UIKit.UIAccessibilityCustomRotor.Direction
    constructor();
}