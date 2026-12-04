import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

export class ICAuthorizationStatus{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static notDetermined: ImageCaptureCore.ICAuthorizationStatus
    static restricted: ImageCaptureCore.ICAuthorizationStatus
    static denied: ImageCaptureCore.ICAuthorizationStatus
    static authorized: ImageCaptureCore.ICAuthorizationStatus
}