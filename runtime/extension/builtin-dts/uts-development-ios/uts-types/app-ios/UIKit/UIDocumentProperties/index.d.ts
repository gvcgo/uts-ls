import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Information that UIKit uses to generate a document header for a navigation item’s title menu.
 */
export class UIDocumentProperties extends ObjectiveC.NSObject{
    /**
     * Creates a document properties object from the metadata object you specify.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * A closure that provides drag items that represent the document.
     */
    dragItemsProvider: (param0: (UIKit.UIDragSession))=> UIKit.UIDragItem[]
    /**
     * A closure that provides an activity view controller for sharing the document.
     */
    activityViewControllerProvider: (param0: void)=> UIKit.UIActivityViewController
    /**
     * A Boolean value that determines whether to render an icon of the document in the navigation bar.
     */
    wantsIconRepresentation: Swift.Bool
}