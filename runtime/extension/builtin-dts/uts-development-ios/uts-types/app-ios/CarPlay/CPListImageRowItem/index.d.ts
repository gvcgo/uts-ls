import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A list template row that displays a series of images.
 */
export class CPListImageRowItem extends ObjectiveC.NSObject{
    /**
     * Creates a list item that displays a row of images.
     * @paramLabel text
     * @paramLabel images
     */
    constructor(text: Swift.String, images: UIKit.UIImage[]);
    /**
     * The list item’s primary text.
     */
    text: Swift.String
    /**
     * An opaque value for the list item.
     */
    userInfo: any
    /**
     * An optional closure that CarPlay invokes when the user selects the list item.
     */
    handler: (param0: [CarPlay.CPSelectableListItem, (param0: void)=> void])=> void
    /**
     * A Boolean value that indicates if the item is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * The images that appear in the list item’s image row.
     */
    gridImages: UIKit.UIImage[]
    /**
     * Adds, removes, reorders, or updates the images in the list item’s image row.
     * @paramLabel _
     */
    update(param1: UIKit.UIImage[]): void;
    /**
     * An optional closure that CarPlay invokes when the user selects an image.
     */
    listImageRowHandler: (param0: [CarPlay.CPListImageRowItem, Swift.Int, (param0: void)=> void])=> void
    /**
     * The maximum size of an image that an image row can display.
     */
    static maximumImageSize: CoreFoundation.CGSize
    /**
     * Creates a list item that displays a row of images.
     */
    constructor();
}