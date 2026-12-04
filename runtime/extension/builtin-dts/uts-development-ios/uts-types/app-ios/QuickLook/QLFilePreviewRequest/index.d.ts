import * as ObjectiveC from 'ObjectiveC';
import * as QuickLook from 'QuickLook';
import * as Foundation from 'Foundation';

/**
 * A Quick Look preview request that indicates the content to preview.
 */
export class QLFilePreviewRequest extends ObjectiveC.NSObject{
    /**
     * The URL that indicates the content to preview.
     */
    fileURL: Foundation.URL
    constructor();
}