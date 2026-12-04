import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHAssetResourceRequestOptions extends ObjectiveC.NSObject{
    isNetworkAccessAllowed: Swift.Bool
    progressHandler: (param0: (Swift.Double))=> void
    constructor();
}