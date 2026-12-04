import * as ObjectiveC from 'ObjectiveC';
import * as QuickLook from 'QuickLook';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Foundation from 'Foundation';

/**
 * An attachment for a Quick Look preview reply that provides additional content for the system to display a preview.
 */
export class QLPreviewReplyAttachment extends ObjectiveC.NSObject{
    /**
     * The data of the preview attachment.
     */
    data: Foundation.Data
    /**
     * The content type of the preview attachment.
     */
    contentType: UniformTypeIdentifiers.UTType
    /**
     * Creates a preview reply attachment with the specified type.
     * @paramLabel data
     * @paramLabel contentType
     */
    constructor(data: Foundation.Data, contentType: UniformTypeIdentifiers.UTType);
    /**
     * Creates a preview reply attachment with the specified type.
     */
    constructor();
}