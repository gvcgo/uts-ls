import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An abstract base class for interface templates.
 */
export class CPTemplate extends ObjectiveC.NSObject{
    /**
     * Any custom data or object that you want to associate with the template.
     */
    userInfo: any
    /**
     * A short title that describes the content of the tab.
     */
    tabTitle: Swift.String
    /**
     * An image that represents the content of the tab.
     */
    tabImage: UIKit.UIImage
    /**
     * A system object that provides a title and image for common tab content, such as contacts or favorites.
     */
    tabSystemItem: UIKit.UITabBarItem.SystemItem
    /**
     * An indicator you use to call attention to the tab. 
     */
    showsTabBadge: Swift.Bool
    constructor();
}