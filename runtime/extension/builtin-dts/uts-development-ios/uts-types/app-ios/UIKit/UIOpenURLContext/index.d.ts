import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * A system-provided object that contains the information you need to open a single URL.
 */
export class UIOpenURLContext extends ObjectiveC.NSObject{
    /**
     * The URL to open.
     */
    url: Foundation.URL
    /**
     * Additional information for determining how to open the URL.
     */
    options: UIKit.UIScene.OpenURLOptions
}