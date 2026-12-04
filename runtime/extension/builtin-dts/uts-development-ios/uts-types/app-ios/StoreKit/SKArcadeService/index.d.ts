import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class SKArcadeService extends ObjectiveC.NSObject{
    /**
     * @paramLabel fromLib
     * @paramLabel randomFromLibLength
     * @paramLabel resultHandler
     */
    static registerArcadeAppWithRandom(fromLib: Foundation.Data, randomFromLibLength: Swift.UInt32, resultHandler: (param0: [Foundation.Data, Swift.UInt32, Foundation.Data, Swift.UInt32, Error])=> void): void;
    /**
     * @paramLabel withNonce
     * @paramLabel resultHandler
     */
    static arcadeSubscriptionStatus(withNonce: Swift.UInt64, resultHandler: (param0: [Foundation.Data, Swift.UInt32, Foundation.Data, Swift.UInt32, Error])=> void): void;
    static repairArcadeApp(): void;
    constructor();
}