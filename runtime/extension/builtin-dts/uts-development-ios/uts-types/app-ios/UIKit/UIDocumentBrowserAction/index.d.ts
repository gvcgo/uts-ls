export * from "./Availability"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A custom action that you can create and add to a document browser’s Edit menu or navigation bar.
 */
export class UIDocumentBrowserAction extends ObjectiveC.NSObject{
    /**
     * Instantiates and returns a new browser action item.
     * @paramLabel identifier
     * @paramLabel localizedTitle
     * @paramLabel availability
     * @paramLabel handler
     */
    constructor(identifier: Swift.String, localizedTitle: Swift.String, availability: UIKit.UIDocumentBrowserAction.Availability, handler: (param0: (Foundation.URL[]))=> void);
    /**
     * The action's unique identifier.
     */
    identifier: Swift.String
    /**
     * The title that appears in the menu or navigation bar.
     */
    localizedTitle: Swift.String
    /**
     * A value that defines where the action can appear (in the Edit Menu, the navigation bar, or both).
     */
    availability: UIKit.UIDocumentBrowserAction.Availability
    /**
     * The action's image displayed in the navigation bar.
     */
    image: UIKit.UIImage
    /**
     * An array of uniform type identifiers that define the types of documents that the action supports. 
     */
    supportedContentTypes: Swift.String[]
    /**
     * A Boolean value that determines whether the action can be triggered on more than one document at a time.
     */
    supportsMultipleItems: Swift.Bool
}