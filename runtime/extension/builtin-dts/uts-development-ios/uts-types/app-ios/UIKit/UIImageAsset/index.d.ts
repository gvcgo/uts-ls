import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A container for a collection of images that represent multiple ways of describing a single piece of artwork.
 */
export class UIImageAsset extends ObjectiveC.NSObject{
    /**
     * Creates an image asset from data in an unarchiver.
     */
    constructor();
    /**
     * Creates an image asset from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Retrieves the variant of the image that best matches the specified image configuration details.
     * @paramLabel with
     */
    image(_with: UIKit.UIImage.Configuration): UIKit.UIImage;
    /**
     * Registers an image with the specified image configuration details.
     * @paramLabel _
     * @paramLabel with
     */
    register(param1: UIKit.UIImage, _with: UIKit.UIImage.Configuration): void;
    /**
     * Unregisters the image with the specified image configuration details from the image asset.
     * @paramLabel with
     */
    unregisterImage(_with: UIKit.UIImage.Configuration): void;
    /**
     * Retrieves the variant of the image that best matches the specified image configuration details.
     * @paramLabel with
     */
    image(_with: UIKit.UITraitCollection): UIKit.UIImage;
    /**
     * Registers an image with the specified image configuration details.
     * @paramLabel _
     * @paramLabel with
     */
    register(param1: UIKit.UIImage, _with: UIKit.UITraitCollection): void;
    /**
     * Unregisters the image with the specified trait collection from the image asset.
     * @paramLabel imageWith
     */
    unregister(imageWith: UIKit.UITraitCollection): void;
}