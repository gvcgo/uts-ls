export * from "./ElementOrder"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object containing the configuration details for the contextual menu. 
 */
export class UIContextMenuConfiguration extends ObjectiveC.NSObject{
    /**
     * The unique identifier for this configuration object. 
     */
    identifier: Foundation.NSCopying
    /**
     * A set of identifiers corresponding to each item other than the primary item in a multiple-item interaction.
     */
    secondaryItemIdentifiers: Swift.Set<Swift.AnyHashable>
    /**
     * The number of items in a multiple-item interaction.
     */
    badgeCount: Swift.Int
    /**
     * The preferred menu-element ordering strategy for the menu.
     */
    preferredMenuElementOrder: UIKit.UIContextMenuConfiguration.ElementOrder
    /**
     * Creates a menu configuration object with the specified action and preview providers.
     */
    constructor();
    /**
     * Creates a menu configuration object with the specified action and preview providers.
     * @paramLabel identifier
     * @paramLabel previewProvider
     * @paramLabel actionProvider
     */
    constructor(identifier: Foundation.NSCopying, previewProvider: (param0: void)=> UIKit.UIViewController, actionProvider: (param0: (UIKit.UIMenuElement[]))=> UIKit.UIMenu);
}