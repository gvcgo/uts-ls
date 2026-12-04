import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A group of one or more bar button items for placement on a navigation bar or shortcuts bar.
 */
export class UIBarButtonItemGroup extends ObjectiveC.NSObject{
    /**
     * Creates a bar button item group from data in an unarchiver.
     * @paramLabel barButtonItems
     * @paramLabel representativeItem
     */
    constructor(barButtonItems: UIKit.UIBarButtonItem[], representativeItem: UIKit.UIBarButtonItem);
    /**
     * Creates a bar button item group from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The bar button items to display on the bar.
     */
    barButtonItems: UIKit.UIBarButtonItem[]
    /**
     * The item to display for a group when space is constrained.
     */
    representativeItem: UIKit.UIBarButtonItem
    /**
     * A Boolean value indicating whether the representative item is showing in place of the group’s items.
     */
    isDisplayingRepresentativeItem: Swift.Bool
    /**
     * A Boolean value that determines whether the group is always available through the UI.
     */
    alwaysAvailable: Swift.Bool
    /**
     * A menu element that represents the group when it appears in a menu.
     */
    menuRepresentation: UIKit.UIMenuElement
    /**
     * A Boolean that determines the visibility of the group.
     */
    isHidden: Swift.Bool
    /**
     * Creates a bar button item group from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a fixed group that a person can’t move or remove from the navigation bar during layout customization.
     * @paramLabel representativeItem
     * @paramLabel items
     */
    static fixedGroup(representativeItem: UIKit.UIBarButtonItem, items: UIKit.UIBarButtonItem[]): UIKit.UIBarButtonItemGroup;
    /**
     * Creates a movable group that a person can move but can’t remove from the navigation bar during layout customization.
     * @paramLabel customizationIdentifier
     * @paramLabel representativeItem
     * @paramLabel items
     */
    static movableGroup(customizationIdentifier: Swift.String, representativeItem: UIKit.UIBarButtonItem, items: UIKit.UIBarButtonItem[]): UIKit.UIBarButtonItemGroup;
    /**
     * Creates an optional group that a person can move, add to, or remove from the navigation bar during layout customization.
     * @paramLabel customizationIdentifier
     * @paramLabel isInDefaultCustomization
     * @paramLabel representativeItem
     * @paramLabel items
     */
    static optionalGroup(customizationIdentifier: Swift.String, isInDefaultCustomization: Swift.Bool, representativeItem: UIKit.UIBarButtonItem, items: UIKit.UIBarButtonItem[]): UIKit.UIBarButtonItemGroup;
}