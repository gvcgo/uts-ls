import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that defines a set of properties you implement to make a preview of your application’s content.
 */
export interface QLPreviewItem<QLPreviewItem> extends NSObjectProtocol{
    /**
     * The URL of the item to preview.
     */
    previewItemURL: Foundation.URL
    /**
     * The title to display for the preview item.
     */
    previewItemTitle: Swift.String
}