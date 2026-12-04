import * as ObjectiveC from 'ObjectiveC';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

/**
 * The object that coordinates your app’s authentication requests with a TV provider’s authentication service.
 */
export class VSAccountManager extends ObjectiveC.NSObject{
    /**
     * The delegate of the account manager object.
     */
    delegate: VideoSubscriberAccount.VSAccountManagerDelegate
    /**
     * Checks your app’s access to user subscription information, and requests access if needed.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    checkAccessStatus(options: , completionHandler: (param0: [VideoSubscriberAccount.VSAccountAccessStatus, Error])=> void): void;
    /**
     * Checks your app’s access to user subscription information, and requests access if needed.
     * @paramLabel options
     */
    checkAccessStatus(options: ): VideoSubscriberAccount.VSAccountAccessStatus;
    /**
     * Submits a request for subscriber account information.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    enqueue(param1: VideoSubscriberAccount.VSAccountMetadataRequest, completionHandler: (param0: [VideoSubscriberAccount.VSAccountMetadata, Error])=> void): VideoSubscriberAccount.VSAccountManagerResult;
    constructor();
}