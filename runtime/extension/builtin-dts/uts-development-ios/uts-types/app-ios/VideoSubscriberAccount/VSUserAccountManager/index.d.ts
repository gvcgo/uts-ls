export * from "./QueryOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

export class VSUserAccountManager extends ObjectiveC.NSObject{
    static shared: VideoSubscriberAccount.VSUserAccountManager
    constructor();
    /**
     * @paramLabel _
     */
    update(param1: VideoSubscriberAccount.VSUserAccount): void;
    /**
     * @paramLabel options
     */
    userAccounts(options: VideoSubscriberAccount.VSUserAccountManager.QueryOptions): VideoSubscriberAccount.VSUserAccount[];
}