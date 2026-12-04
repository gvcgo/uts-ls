import * as Swift from 'Swift';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

export namespace VSUserAccountManager{
    export class QueryOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        static allDevices: VideoSubscriberAccount.VSUserAccountManager.QueryOptions
    }
}