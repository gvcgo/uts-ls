export * from "./RepresentationTypes"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';

export namespace QLThumbnailGenerator{
    /**
     * A request to generate a thumbnail for a file.
     */
    export class Request extends ObjectiveC.NSObject{
        /**
         * Creates a new request for a thumbnail with the specified parameters for a file at a provided URL.
         * @paramLabel fileAt
         * @paramLabel size
         * @paramLabel scale
         * @paramLabel representationTypes
         */
        constructor(fileAt: Foundation.URL, size: CoreFoundation.CGSize, scale: CoreGraphics.CGFloat, representationTypes: QuickLookThumbnailing.QLThumbnailGenerator.Request.RepresentationTypes);
        /**
         * The content type of the source data for the thumbnail request.
         */
        contentType: UniformTypeIdentifiers.UTType
        /**
         * The minimum height or width for a generated thumbnail.
         */
        minimumDimension: CoreGraphics.CGFloat
        /**
         * A Boolean value indicating whether the generated thumbnail request should include icon decorations.
         */
        iconMode: Swift.Bool
        /**
         * The size of the thumbnails.
         */
        size: CoreFoundation.CGSize
        /**
         * The pixel density of the display on the intended device.
         */
        scale: CoreGraphics.CGFloat
        /**
         * The thumbnail sizes that you provide for a thumbnail request.
         */
        representationTypes: QuickLookThumbnailing.QLThumbnailGenerator.Request.RepresentationTypes
    }
}