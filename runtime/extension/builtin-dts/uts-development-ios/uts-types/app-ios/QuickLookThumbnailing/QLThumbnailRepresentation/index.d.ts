export * from "./RepresentationType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';

/**
 * Information about the thumbnail that the thumbnail generator returns.
 */
export class QLThumbnailRepresentation extends ObjectiveC.NSObject{
    /**
     * The type of thumbnail.
     */
    type: QuickLookThumbnailing.QLThumbnailRepresentation.RepresentationType
    /**
     * A thumbnail in the form of a Core Graphics image object.
     */
    cgImage: CoreGraphics.CGImage
    /**
     * The rectangle within the thumbnail image of the document that represents its contents.
     */
    contentRect: CoreFoundation.CGRect
    constructor();
}