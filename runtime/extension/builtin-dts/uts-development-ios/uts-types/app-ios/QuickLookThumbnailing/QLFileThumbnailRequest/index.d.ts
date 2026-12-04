import * as ObjectiveC from 'ObjectiveC';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A request to generate a thumbnail for a custom file type.
 */
export class QLFileThumbnailRequest extends ObjectiveC.NSObject{
    /**
     * The maximum accepted size of a thumbnail.
     */
    maximumSize: CoreFoundation.CGSize
    /**
     * The minimum accepted size of a thumbnail.
     */
    minimumSize: CoreFoundation.CGSize
    /**
     * The scale of the requested thumbnail.
     */
    scale: CoreGraphics.CGFloat
    /**
     * The URL of the image file to use for the thumbnail.
     */
    fileURL: Foundation.URL
    constructor();
}