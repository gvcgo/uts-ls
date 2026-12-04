import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';
import * as Swift from 'Swift';

/**
 * The object that provides a thumbnail for a custom file type.
 */
export class QLThumbnailReply extends ObjectiveC.NSObject{
    /**
     * A short string that identifies the file type that the system uses as a badge when producing an icon thumbnail.
     */
    extensionBadge: Swift.String
    /**
     * Creates a new thumbnail for a custom file type using a file at the given URL.
     * @paramLabel contextSize
     * @paramLabel drawing
     */
    constructor(contextSize: CoreFoundation.CGSize, drawing: (param0: (CoreGraphics.CGContext))=> Swift.Bool);
    /**
     * Creates a new thumbnail for a custom file type using a file at the given URL.
     * @paramLabel contextSize
     * @paramLabel currentContextDrawing
     */
    constructor(contextSize: CoreFoundation.CGSize, currentContextDrawing: (param0: void)=> Swift.Bool);
    /**
     * Creates a new thumbnail for a custom file type using a file at the given URL.
     * @paramLabel imageFileURL
     */
    constructor(imageFileURL: Foundation.URL);
}