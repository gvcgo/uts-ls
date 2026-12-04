import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';
import * as Swift from 'Swift';

/**
 * An object that describes the appearance of a message list item’s leading region.
 */
export class CPMessageListItemLeadingConfiguration extends ObjectiveC.NSObject{
    /**
     * A Boolean value that determines whether the message list item displays an unread indicator.
     */
    isUnread: Swift.Bool
    /**
     * The configuration’s item.
     */
    leadingItem: CarPlay.CPMessageLeadingItem
    /**
     * The configuration’s image.
     */
    leadingImage: UIKit.UIImage
    /**
     * Creates a leading configuration that contains an item and an image.
     * @paramLabel leadingItem
     * @paramLabel leadingImage
     * @paramLabel unread
     */
    constructor(leadingItem: CarPlay.CPMessageLeadingItem, leadingImage: UIKit.UIImage, unread: Swift.Bool);
    /**
     * Creates a leading configuration that contains an item and an image.
     */
    constructor();
}