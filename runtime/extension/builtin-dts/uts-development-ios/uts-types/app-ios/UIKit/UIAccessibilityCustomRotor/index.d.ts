export * from "./SystemRotorType"
export * from "./Direction"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A context-sensitive function that helps VoiceOver users find the next instance of a related element.
 */
export class UIAccessibilityCustomRotor extends ObjectiveC.NSObject{
    /**
     * Creates a rotor for the specified type of item.
     * @paramLabel name
     * @paramLabel itemSearch
     */
    constructor(name: Swift.String, itemSearch: (param0: (UIKit.UIAccessibilityCustomRotorSearchPredicate))=> UIKit.UIAccessibilityCustomRotorItemResult);
    /**
     * Creates a rotor for the specified type of item.
     * @paramLabel attributedName
     * @paramLabel itemSearch
     */
    constructor(attributedName: Foundation.NSAttributedString, itemSearch: (param0: (UIKit.UIAccessibilityCustomRotorSearchPredicate))=> UIKit.UIAccessibilityCustomRotorItemResult);
    /**
     * Creates a rotor for the specified type of item.
     * @paramLabel systemType
     * @paramLabel itemSearch
     */
    constructor(systemType: UIKit.UIAccessibilityCustomRotor.SystemRotorType, itemSearch: (param0: (UIKit.UIAccessibilityCustomRotorSearchPredicate))=> UIKit.UIAccessibilityCustomRotorItemResult);
    /**
     * The name of the rotor.
     */
    name: Swift.String
    /**
     * The name of the rotor as an attributed string.
     */
    attributedName: Foundation.NSAttributedString
    /**
     * The block for retrieving the next or previous rotor. 
     */
    itemSearchBlock: (param0: (UIKit.UIAccessibilityCustomRotorSearchPredicate))=> UIKit.UIAccessibilityCustomRotorItemResult
    /**
     * The type of content that the rotor searches.
     */
    systemRotorType: UIKit.UIAccessibilityCustomRotor.SystemRotorType
    /**
     * Creates a rotor for the specified type of item.
     */
    constructor();
}