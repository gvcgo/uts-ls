import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * An object that describes the appearance of a message list item’s trailing region.
 */
export class CPMessageListItemTrailingConfiguration extends ObjectiveC.NSObject{
    /**
     * The configuration’s item.
     */
    trailingItem: CarPlay.CPMessageTrailingItem
    /**
     * The configuration’s image.
     */
    trailingImage: UIKit.UIImage
    /**
     * Creates a trailing configuration that contains an item and an image.
     * @paramLabel trailingItem
     * @paramLabel trailingImage
     */
    constructor(trailingItem: CarPlay.CPMessageTrailingItem, trailingImage: UIKit.UIImage);
    /**
     * Creates a trailing configuration that contains an item and an image.
     */
    constructor();
}