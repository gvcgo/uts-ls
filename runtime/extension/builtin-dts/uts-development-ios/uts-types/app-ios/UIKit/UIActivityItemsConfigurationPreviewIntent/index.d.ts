import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A structure that specifies the types of activity item previews.
 */
export class UIActivityItemsConfigurationPreviewIntent{
    /**
     * Creates a preview intent with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a preview intent with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A full-size preview image.
     */
    static fullSize: UIKit.UIActivityItemsConfigurationPreviewIntent
    /**
     * A thumbnail preview image.
     */
    static thumbnail: UIKit.UIActivityItemsConfigurationPreviewIntent
}