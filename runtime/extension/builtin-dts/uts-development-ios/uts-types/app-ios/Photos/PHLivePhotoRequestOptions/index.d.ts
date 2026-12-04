import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHLivePhotoRequestOptions extends ObjectiveC.NSObject{
    version: Photos.PHImageRequestOptionsVersion
    deliveryMode: Photos.PHImageRequestOptionsDeliveryMode
    isNetworkAccessAllowed: Swift.Bool
    progressHandler: (param0: [Swift.Double, Error, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>, ])=> void
    constructor();
}