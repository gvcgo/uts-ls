import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * The result of a deletion request.
 */
export class ICDeleteResult{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The deletion succeeded.
     */
    static successful: ImageCaptureCore.ICDeleteResult
    /**
     * The deletion was canceled.
     */
    static canceled: ImageCaptureCore.ICDeleteResult
    /**
     * The deletion failed.
     */
    static failed: ImageCaptureCore.ICDeleteResult
}