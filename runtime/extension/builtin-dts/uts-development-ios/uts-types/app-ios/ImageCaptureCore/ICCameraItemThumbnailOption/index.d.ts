import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * An option for the item’s thumbnail.
 */
export class ICCameraItemThumbnailOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static imageSourceThumbnailMaxPixelSize: ImageCaptureCore.ICCameraItemThumbnailOption
    static imageSourceShouldCache: ImageCaptureCore.ICCameraItemThumbnailOption
}