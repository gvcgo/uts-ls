import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class PHLivePhoto extends ObjectiveC.NSObject{
    size: CoreFoundation.CGSize
    /**
     * @paramLabel withRequestID
     */
    static cancelRequest(withRequestID: Swift.Int32): void;
}