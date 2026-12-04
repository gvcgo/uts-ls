import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An interface for an object that represents a menu element without child elements.
 */
export interface UIMenuLeaf<UIMenuLeaf> extends NSObjectProtocol{
    /**
     * A short display title for the menu element.
     */
    title: Swift.String
    /**
     * An image that appears next to the menu element.
     */
    image: UIKit.UIImage
    /**
     * A long, informative title to use in the keyboard shortcut overlay.
     */
    discoverabilityTitle: Swift.String
    /**
     * The attributes that determine the style of the menu element.
     */
    attributes: UIKit.UIMenuElement.Attributes
    /**
     * The menu element’s selection state.
     */
    state: UIKit.UIMenuElement.State
    /**
     * The object on behalf of which to perform the menu element’s primary action.
     */
    sender: any
    /**
     * The item you can use as an anchor for subsequent presentations.
     */
    presentationSourceItem: UIKit.UIPopoverPresentationControllerSourceItem
    /**
     * Performs the element’s primary action.
     * @paramLabel _
     * @paramLabel target
     */
    performWithSender<UIMenuLeaf>(param1: any, target: any): void;
}