import * as Foundation from 'Foundation';
import * as QuickLook from 'QuickLook';
import * as Swift from 'Swift';

/**
 * A protocol for implementing a custom controller to create previews of files.
 */
export interface QLPreviewingController<QLPreviewingController> extends NSObjectProtocol{
    /**
     * Prepares the preview for a file by using the data from Spotlight’s searchable item.
     * @paramLabel identifier
     * @paramLabel queryString
     * @paramLabel completionHandler
     */
    preparePreviewOfSearchableItem<QLPreviewingController>(identifier: Swift.String, queryString: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Prepares the preview for a file by using the data from Spotlight’s searchable item.
     * @paramLabel identifier
     * @paramLabel queryString
     */
    preparePreviewOfSearchableItem<QLPreviewingController>(identifier: Swift.String, queryString: Swift.String): void;
    /**
     * Prepares the preview of a file at the specified file’s URL.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    preparePreviewOfFile<QLPreviewingController>(at: Foundation.URL, completionHandler: (param0: (Error))=> void): void;
    /**
     * Prepares the preview of a file at the specified file’s URL.
     * @paramLabel at
     */
    preparePreviewOfFile<QLPreviewingController>(at: Foundation.URL): void;
    /**
     * Prepares the preview of a file identified within a file preview request.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    providePreview<QLPreviewingController>(_for: QuickLook.QLFilePreviewRequest, completionHandler: (param0: [QuickLook.QLPreviewReply, Error])=> void): void;
    /**
     * Prepares the preview of a file identified within a file preview request.
     * @paramLabel for
     */
    providePreview<QLPreviewingController>(_for: QuickLook.QLFilePreviewRequest): QuickLook.QLPreviewReply;
}