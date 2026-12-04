import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An application shortcut item, also called a Home Screen dynamic quick action, that specifies a user-initiated action for your app.
 */
export class UIApplicationShortcutItem extends ObjectiveC.NSObject{
    /**
     * Creates an immutable Home Screen dynamic quick action with user-visible title, icon, and user info dictionary.
     * @paramLabel type
     * @paramLabel localizedTitle
     * @paramLabel localizedSubtitle
     * @paramLabel icon
     * @paramLabel userInfo
     */
    constructor(type: Swift.String, localizedTitle: Swift.String, localizedSubtitle: Swift.String, icon: UIKit.UIApplicationShortcutIcon, userInfo: );
    /**
     * Creates an immutable Home Screen dynamic quick action with user-visible title, icon, and user info dictionary.
     * @paramLabel type
     * @paramLabel localizedTitle
     */
    constructor(type: Swift.String, localizedTitle: Swift.String);
    /**
     * A required, app-specific string that you employ to identify the type of quick action to perform.
     */
    type: Swift.String
    /**
     * The required, user-visible title for the Home Screen dynamic quick action.
     */
    localizedTitle: Swift.String
    /**
     * The optional, user-visible subtitle for the Home Screen dynamic quick action.
     */
    localizedSubtitle: Swift.String
    /**
     * The optional icon for the Home Screen dynamic quick action.
     */
    icon: UIKit.UIApplicationShortcutIcon
    /**
     * Optional, app-specific information that you can provide for use when your app performs the Home screen quick action.
     */
    userInfo: 
    /**
     * The object that determines which scene handles the quick action.
     */
    targetContentIdentifier: any
}