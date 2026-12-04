export * from "./SystemItem"
export * from "./Style"

import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A specialized button for placement on a toolbar, navigation bar, or shortcuts bar.
 */
export class UIBarButtonItem extends UIKit.UIBarItem{
    /**
     * Creates an item using the specified custom view.
     */
    constructor();
    /**
     * Creates an item using the specified custom view.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates an item using the specified custom view.
     * @paramLabel image
     * @paramLabel style
     * @paramLabel target
     * @paramLabel action
     */
    constructor(image: UIKit.UIImage, style: UIKit.UIBarButtonItem.Style, target: any, action: ObjectiveC.Selector);
    /**
     * Creates an item using the specified custom view.
     * @paramLabel image
     * @paramLabel landscapeImagePhone
     * @paramLabel style
     * @paramLabel target
     * @paramLabel action
     */
    constructor(image: UIKit.UIImage, landscapeImagePhone: UIKit.UIImage, style: UIKit.UIBarButtonItem.Style, target: any, action: ObjectiveC.Selector);
    /**
     * Creates an item using the specified custom view.
     * @paramLabel title
     * @paramLabel style
     * @paramLabel target
     * @paramLabel action
     */
    constructor(title: Swift.String, style: UIKit.UIBarButtonItem.Style, target: any, action: ObjectiveC.Selector);
    /**
     * Creates an item using the specified custom view.
     * @paramLabel barButtonSystemItem
     * @paramLabel target
     * @paramLabel action
     */
    constructor(barButtonSystemItem: UIKit.UIBarButtonItem.SystemItem, target: any, action: ObjectiveC.Selector);
    /**
     * Creates an item using the specified custom view.
     * @paramLabel customView
     */
    constructor(customView: UIKit.UIView);
    /**
     * Creates a new fixed-width space item.
     * @paramLabel _
     */
    static fixedSpace(param1: CoreGraphics.CGFloat): UIBarButtonItem;
    /**
     * Creates a new flexible-width space item.
     */
    static flexibleSpace(): UIBarButtonItem;
    /**
     * The style of the item.
     */
    style: UIKit.UIBarButtonItem.Style
    /**
     * The width of the item.
     */
    width: CoreGraphics.CGFloat
    /**
     * The set of possible titles to display on the bar button.
     */
    possibleTitles: Swift.Set<Swift.String>
    /**
     * A custom view representing the item.
     */
    customView: UIKit.UIView
    /**
     * The selector defining the action message to send to the target object when the user taps this bar button item.
     */
    action: ObjectiveC.Selector
    /**
     * The object that receives an action when the user selects the item.
     */
    target: AnyObject
    /**
     * The action associated with the item.
     */
    primaryAction: UIKit.UIAction
    /**
     * The context menu for this button.
     */
    menu: UIKit.UIMenu
    /**
     * The preferred menu-element ordering strategy for the menu.
     */
    preferredMenuElementOrder: UIKit.UIContextMenuConfiguration.ElementOrder
    /**
     * A Boolean value that indicates whether the button represents an action or selection.
     */
    changesSelectionAsPrimaryAction: Swift.Bool
    /**
     * A Boolean value that indicates whether the button is in a selected state.
     */
    isSelected: Swift.Bool
    /**
     * A Boolean that determines the visibility of the item.
     */
    isHidden: Swift.Bool
    /**
     * A menu element that represents the item when it appears in a menu.
     */
    menuRepresentation: UIKit.UIMenuElement
    /**
     * Places the item in a fixed group that a person can’t move or remove from the navigation bar during layout customization.
     */
    creatingFixedGroup(): UIKit.UIBarButtonItemGroup;
    /**
     * Places the item in a movable group that a person can move but can’t remove from the navigation bar during layout customization.
     * @paramLabel customizationIdentifier
     */
    creatingMovableGroup(customizationIdentifier: Swift.String): UIKit.UIBarButtonItemGroup;
    /**
     * Sets the background image for the specified state, style, and metrics.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel barMetrics
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the background image for the specified state, style, and metrics.
     * @paramLabel for
     * @paramLabel barMetrics
     */
    backgroundImage(_for: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * Sets the background image for the specified state, style, and metrics.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel style
     * @paramLabel barMetrics
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State, style: UIKit.UIBarButtonItem.Style, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the background image for the specified state, style, and metrics.
     * @paramLabel for
     * @paramLabel style
     * @paramLabel barMetrics
     */
    backgroundImage(_for: UIKit.UIControl.State, style: UIKit.UIBarButtonItem.Style, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * The tint color to apply to the button item.
     */
    tintColor: UIKit.UIColor
    /**
     * Sets the background vertical position offset for specified bar metrics.
     * @paramLabel _
     * @paramLabel for
     */
    setBackgroundVerticalPositionAdjustment(param1: CoreGraphics.CGFloat, _for: UIKit.UIBarMetrics): void;
    /**
     * Returns the background vertical position offset for specified bar metrics.
     * @paramLabel for
     */
    backgroundVerticalPositionAdjustment(_for: UIKit.UIBarMetrics): CoreGraphics.CGFloat;
    /**
     * Sets the title offset for specified bar metrics.
     * @paramLabel _
     * @paramLabel for
     */
    setTitlePositionAdjustment(param1: UIKit.UIOffset, _for: UIKit.UIBarMetrics): void;
    /**
     * Returns the title offset for specified bar metrics.
     * @paramLabel for
     */
    titlePositionAdjustment(_for: UIKit.UIBarMetrics): UIKit.UIOffset;
    /**
     * Sets the back button background image for a specified control state and bar metrics.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel barMetrics
     */
    setBackButtonBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the back button background image for a specified control state and bar metrics.
     * @paramLabel for
     * @paramLabel barMetrics
     */
    backButtonBackgroundImage(_for: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * Sets the back button title offset for specified bar metrics.
     * @paramLabel _
     * @paramLabel for
     */
    setBackButtonTitlePositionAdjustment(param1: UIKit.UIOffset, _for: UIKit.UIBarMetrics): void;
    /**
     * Returns the back button title offset for specified bar metrics.
     * @paramLabel for
     */
    backButtonTitlePositionAdjustment(_for: UIKit.UIBarMetrics): UIKit.UIOffset;
    /**
     * Sets the back button vertical position offset for specified bar metrics.
     * @paramLabel _
     * @paramLabel for
     */
    setBackButtonBackgroundVerticalPositionAdjustment(param1: CoreGraphics.CGFloat, _for: UIKit.UIBarMetrics): void;
    /**
     * Returns the back button vertical position offset for specified bar metrics.
     * @paramLabel for
     */
    backButtonBackgroundVerticalPositionAdjustment(_for: UIKit.UIBarMetrics): CoreGraphics.CGFloat;
    /**
     * The group that the button belongs to.
     */
    buttonGroup: UIKit.UIBarButtonItemGroup
    /**
     * Creates an item using the specified custom view.
     * @paramLabel systemItem
     * @paramLabel primaryAction
     * @paramLabel menu
     */
    constructor(systemItem: UIKit.UIBarButtonItem.SystemItem, primaryAction: UIKit.UIAction, menu: UIKit.UIMenu);
    /**
     * Creates an item using the specified custom view.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel primaryAction
     * @paramLabel menu
     */
    constructor(title: Swift.String, image: UIKit.UIImage, primaryAction: UIKit.UIAction, menu: UIKit.UIMenu);
    /**
     * Creates an item using the specified custom view.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel target
     * @paramLabel action
     * @paramLabel menu
     */
    constructor(title: Swift.String, image: UIKit.UIImage, target: Swift.AnyObject, action: ObjectiveC.Selector, menu: UIKit.UIMenu);
    /**
     * Places the item in an optional group that a person can move, add to, or remove from the navigation bar during layout customization.
     * @paramLabel customizationIdentifier
     * @paramLabel isInDefaultCustomization
     */
    creatingOptionalGroup(customizationIdentifier: Swift.String, isInDefaultCustomization: Swift.Bool): UIKit.UIBarButtonItemGroup;
}