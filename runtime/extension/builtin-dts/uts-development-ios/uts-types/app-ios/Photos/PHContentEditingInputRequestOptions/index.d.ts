import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHContentEditingInputRequestOptions extends ObjectiveC.NSObject{
    canHandleAdjustmentData: (param0: (Photos.PHAdjustmentData))=> Swift.Bool
    isNetworkAccessAllowed: Swift.Bool
    progressHandler: (param0: [Swift.Double, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void
    constructor();
}