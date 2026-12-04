import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHVideoRequestOptions extends ObjectiveC.NSObject{
    isNetworkAccessAllowed: Swift.Bool
    version: Photos.PHVideoRequestOptionsVersion
    deliveryMode: Photos.PHVideoRequestOptionsDeliveryMode
    progressHandler: (param0: [Swift.Double, Error, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>, ])=> void
    constructor();
}