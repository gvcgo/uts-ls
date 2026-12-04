import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * A string used to specify the type of setup action to offer for a cloud service.
 */
export class SKCloudServiceSetupAction{
    /**
     * Initializes a setup action to offer for a cloud service using the specified value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A subscribe action in a cloud service setup view, such as an offer to subscribe to Apple Music.
     */
    static subscribe: StoreKit.SKCloudServiceSetupAction
}