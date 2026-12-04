import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ARKit from 'ARKit';

/**
 * An object for customizing the AR Quick Look experience.
 */
export class ARQuickLookPreviewItem extends ObjectiveC.NSObject{
    /**
     * Initializes a new AR Quick Look preview item.
     * @paramLabel fileAt
     */
    constructor(fileAt: Foundation.URL);
    /**
     * The web URL to share when the user invokes the share sheet.
     */
    canonicalWebPageURL: Foundation.URL
    /**
     * A Boolean value that determines whether the user can scale your virtual content using pinch gestures.
     */
    allowsContentScaling: Swift.Bool
}