import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A placeholder cell that supports customizing the drop preview parameters. 
 */
export class UITableViewDropPlaceholder extends UIKit.UITableViewPlaceholder{
    /**
     * The handler block that provides the preview parameters for the specified cell.
     */
    previewParametersProvider: (param0: (UIKit.UITableViewCell))=> UIKit.UIDragPreviewParameters
    /**
     * @paramLabel insertionIndexPath
     * @paramLabel reuseIdentifier
     * @paramLabel rowHeight
     */
    constructor(insertionIndexPath: Foundation.IndexPath, reuseIdentifier: Swift.String, rowHeight: CoreGraphics.CGFloat);
}