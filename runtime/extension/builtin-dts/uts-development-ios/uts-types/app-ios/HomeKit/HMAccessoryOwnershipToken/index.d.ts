import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

/**
 * Authentication data that your app provides when adding an accessory to a home.
 */
export class HMAccessoryOwnershipToken extends ObjectiveC.NSObject{
    /**
     * Creates an ownership token from data.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
}