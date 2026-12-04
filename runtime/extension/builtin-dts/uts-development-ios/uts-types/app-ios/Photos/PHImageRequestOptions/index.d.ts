import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Photos from 'Photos';

export class PHImageRequestOptions extends ObjectiveC.NSObject{
    version: Photos.PHImageRequestOptionsVersion
    deliveryMode: Photos.PHImageRequestOptionsDeliveryMode
    resizeMode: Photos.PHImageRequestOptionsResizeMode
    normalizedCropRect: CoreFoundation.CGRect
    isNetworkAccessAllowed: Swift.Bool
    isSynchronous: Swift.Bool
    progressHandler: (param0: [Swift.Double, Error, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>, ])=> void
    constructor();
}