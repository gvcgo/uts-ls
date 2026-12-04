import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * Methods that provide details about how to display your custom content in the large content viewer.
 */
export interface UILargeContentViewerItem<UILargeContentViewerItem> extends NSObjectProtocol{
    /**
     * A Boolean value that indicates whether or not to show the item in the large content viewer.
     */
    showsLargeContentViewer: Swift.Bool
    /**
     * A string that describes an item to display in the large content viewer.
     */
    largeContentTitle: Swift.String
    /**
     * An image that represents an item to display in the large content viewer.
     */
    largeContentImage: UIKit.UIImage
    /**
     * A Boolean value that indicates whether the view scales the item’s image to a larger size or not.
     */
    scalesLargeContentImage: Swift.Bool
    /**
     * Insets to adjust the position of the item’s image so it appears visually centered in the large content viewer.
     */
    largeContentImageInsets: UIKit.UIEdgeInsets
}