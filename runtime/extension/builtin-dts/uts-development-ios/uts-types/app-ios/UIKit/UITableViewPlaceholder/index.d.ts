import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that contains information about a placeholder cell being inserted into a table.
 */
export class UITableViewPlaceholder extends ObjectiveC.NSObject{
    /**
     * Creates a placeholder object with the specified index path and cell-related information.
     * @paramLabel insertionIndexPath
     * @paramLabel reuseIdentifier
     * @paramLabel rowHeight
     */
    constructor(insertionIndexPath: Foundation.IndexPath, reuseIdentifier: Swift.String, rowHeight: CoreGraphics.CGFloat);
    /**
     * The block that updates the contents of the placeholder cell.
     */
    cellUpdateHandler: (param0: (UIKit.UITableViewCell))=> void
}