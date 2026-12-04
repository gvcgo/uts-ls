import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

/**
 * A payload for authenticating a HomeKit accessory.
 */
export class HMAccessorySetupPayload extends ObjectiveC.NSObject{
    /**
     * Creates an accessory setup payload instance that includes an ownership token.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates an accessory setup payload instance that includes an ownership token.
     * @paramLabel url
     * @paramLabel ownershipToken
     */
    constructor(url: Foundation.URL, ownershipToken: HomeKit.HMAccessoryOwnershipToken);
}