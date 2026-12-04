import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A mutable Home Screen dynamic quick action, which is an item that specifies a configurable user-initiated action for your app.
 */
export class UIMutableApplicationShortcutItem extends UIKit.UIApplicationShortcutItem{
    /**
     * A required, app-specific string that you can employ to identify the type of quick action to perform.
     */
    type: Swift.String
    /**
     * The required, user-visible title for the Home Screen dynamic mutable quick action.
     */
    localizedTitle: Swift.String
    /**
     * The optional, user-visible subtitle for the Home Screen dynamic mutable quick action.
     */
    localizedSubtitle: Swift.String
    /**
     * The optional icon for the Home Screen dynamic mutable quick action.
     */
    icon: UIKit.UIApplicationShortcutIcon
    /**
     * Optional, app-specific information that you can provide for use when your app performs the Home Screen dynamic mutable quick action.
     */
    userInfo: 
    /**
     * The object that determines which scene handles the quick action.
     */
    targetContentIdentifier: any
    /**
     * @paramLabel type
     * @paramLabel localizedTitle
     * @paramLabel localizedSubtitle
     * @paramLabel icon
     * @paramLabel userInfo
     */
    constructor(type: Swift.String, localizedTitle: Swift.String, localizedSubtitle: Swift.String, icon: UIKit.UIApplicationShortcutIcon, userInfo: );
    /**
     * @paramLabel type
     * @paramLabel localizedTitle
     */
    constructor(type: Swift.String, localizedTitle: Swift.String);
}