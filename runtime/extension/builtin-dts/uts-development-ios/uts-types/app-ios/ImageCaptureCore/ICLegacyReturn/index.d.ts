export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * A legacy error returned from ImageCaptureCore.
 */
export class ICLegacyReturn{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for the error.
     */
    static errorDomain: Swift.String
    static communicationErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceNotFoundErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceNotOpenErr: ImageCaptureCore.ICLegacyReturn.Code
    static fileCorruptedErr: ImageCaptureCore.ICLegacyReturn.Code
    static ioPendingErr: ImageCaptureCore.ICLegacyReturn.Code
    static invalidObjectErr: ImageCaptureCore.ICLegacyReturn.Code
    static invalidPropertyErr: ImageCaptureCore.ICLegacyReturn.Code
    static indexOutOfRangeErr: ImageCaptureCore.ICLegacyReturn.Code
    static propertyTypeNotFoundErr: ImageCaptureCore.ICLegacyReturn.Code
    static cannotYieldDevice: ImageCaptureCore.ICLegacyReturn.Code
    static dataTypeNotFoundErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceMemoryAllocationErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceInternalErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceInvalidParamErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceAlreadyOpenErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceLocationIDNotFoundErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceGUIDNotFoundErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceIOServicePathNotFoundErr: ImageCaptureCore.ICLegacyReturn.Code
    static deviceUnsupportedErr: ImageCaptureCore.ICLegacyReturn.Code
    static frameworkInternalErr: ImageCaptureCore.ICLegacyReturn.Code
    static extensionInternalErr: ImageCaptureCore.ICLegacyReturn.Code
    static invalidSessionErr: ImageCaptureCore.ICLegacyReturn.Code
}