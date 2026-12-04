import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * Session options for altering the delivery of the device contents.
 */
export class ICSessionOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static enumerationChronologicalOrder: ImageCaptureCore.ICSessionOptions
}