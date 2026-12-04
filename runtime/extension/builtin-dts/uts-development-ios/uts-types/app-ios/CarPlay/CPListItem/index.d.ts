export * from "./AssistantCellPosition"
export * from "./AssistantCellVisibility"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A selectable row in a list template.
 */
export class CPListItem extends ObjectiveC.NSObject{
    /**
     * Creates a list item with primary text, secondary text, an image, and a disclosure indicator.
     * @paramLabel text
     * @paramLabel detailText
     * @paramLabel image
     * @paramLabel accessoryImage
     * @paramLabel accessoryType
     */
    constructor(text: Swift.String, detailText: Swift.String, image: UIKit.UIImage, accessoryImage: UIKit.UIImage, accessoryType: CarPlay.CPListItemAccessoryType);
    /**
     * Creates a list item with primary text, secondary text, an image, and a disclosure indicator.
     * @paramLabel text
     * @paramLabel detailText
     * @paramLabel image
     */
    constructor(text: Swift.String, detailText: Swift.String, image: UIKit.UIImage);
    /**
     * Creates a list item with primary text, secondary text, an image, and a disclosure indicator.
     * @paramLabel text
     * @paramLabel detailText
     */
    constructor(text: Swift.String, detailText: Swift.String);
    /**
     * A Boolean value that indicates if the item is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * The accessory that the list item displays in its trailing region.
     */
    accessoryType: CarPlay.CPListItemAccessoryType
    /**
     * A Boolean value that determines whether the list item displays its explicit content indicator.
     */
    isExplicitContent: Swift.Bool
    /**
     * The playback progress status for the content that the list item represents.
     */
    playbackProgress: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether the list item displays its Now Playing indicator.
     */
    isPlaying: Swift.Bool
    /**
     * The location where the list item displays its Now Playing indicator.
     */
    playingIndicatorLocation: CarPlay.CPListItemPlayingIndicatorLocation
    /**
     * The maximum size of a list item’s image and accessory image.
     */
    static maximumImageSize: CoreFoundation.CGSize
    /**
     * Updates the list item’s secondary text.
     * @paramLabel _
     */
    setDetailText(param1: Swift.String): void;
    /**
     * Updates the list item’s image.
     * @paramLabel _
     */
    setImage(param1: UIKit.UIImage): void;
    /**
     * Updates the list item’s accessory image.
     * @paramLabel _
     */
    setAccessoryImage(param1: UIKit.UIImage): void;
    /**
     * Updates the list item’s primary text.
     * @paramLabel _
     */
    setText(param1: Swift.String): void;
    /**
     * An optional closure that CarPlay invokes when the user selects the list item.
     */
    handler: (param0: [CarPlay.CPSelectableListItem, (param0: void)=> void])=> void
    /**
     * The list item’s primary text.
     */
    text: Swift.String
    /**
     * An opaque value for the list item.
     */
    userInfo: any
    /**
     * The list item’s secondary text.
     */
    detailText: Swift.String
    /**
     * The image that the list item displays in its leading region.
     */
    image: UIKit.UIImage
    /**
     * The image that the list item displays in its trailing region.
     */
    accessoryImage: UIKit.UIImage
    /**
     * A Boolean value that indicates whether the list item cell shows a disclosure indicator on its trailing edge.
     */
    showsDisclosureIndicator: Swift.Bool
    /**
     * A Boolean value that determines whether the list item displays its explicit content indicator.
     */
    showsExplicitLabel: Swift.Bool
    /**
     * Creates a list item with primary text, secondary text, an image, and a disclosure indicator.
     */
    constructor();
    /**
     * Creates a list item with primary text, secondary text, an image, and a disclosure indicator.
     * @paramLabel text
     * @paramLabel detailText
     * @paramLabel image
     * @paramLabel showsDisclosureIndicator
     */
    constructor(text: Swift.String, detailText: Swift.String, image: UIKit.UIImage, showsDisclosureIndicator: Swift.Bool);
}