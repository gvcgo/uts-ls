import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that manages custom bar button items that you add to the shortcuts bar above the keyboard on iPad.
 */
export class UITextInputAssistantItem extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the user can hide the shortcuts bar.
     */
    allowsHidingShortcuts: Swift.Bool
    /**
     * The array of button item groups to display before the typing suggestions.
     */
    leadingBarButtonGroups: UIKit.UIBarButtonItemGroup[]
    /**
     * The array of button item groups to display after the typing suggestions. 
     */
    trailingBarButtonGroups: UIKit.UIBarButtonItemGroup[]
    constructor();
}