import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * An error resulting from a deletion request.
 */
export class ICDeleteError{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The deletion failed because the file had read-only permissions.
     */
    static readOnly: ImageCaptureCore.ICDeleteError
    /**
     * The deletion failed because the file could not be found.
     */
    static fileMissing: ImageCaptureCore.ICDeleteError
    /**
     * The deletion failed because the device could not be found.
     */
    static deviceMissing: ImageCaptureCore.ICDeleteError
    /**
     * The deletion was canceled.
     */
    static canceled: ImageCaptureCore.ICDeleteError
}