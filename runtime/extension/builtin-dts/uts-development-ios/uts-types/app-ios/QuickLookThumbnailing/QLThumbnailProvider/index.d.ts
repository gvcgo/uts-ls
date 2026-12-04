import * as ObjectiveC from 'ObjectiveC';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';

/**
 * An abstract base class for creating thumbnails of custom file types.
 */
export class QLThumbnailProvider extends ObjectiveC.NSObject{
    /**
     * Creates a thumbnail of a custom file type for a specific request.
     * @paramLabel for
     * @paramLabel _
     */
    provideThumbnail(_for: QuickLookThumbnailing.QLFileThumbnailRequest, param2: (param0: [QuickLookThumbnailing.QLThumbnailReply, Error])=> void): void;
    constructor();
}