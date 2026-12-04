import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

export class VSAccountApplicationProvider extends ObjectiveC.NSObject{
    /**
     * @paramLabel localizedDisplayName
     * @paramLabel identifier
     */
    constructor(localizedDisplayName: Swift.String, identifier: Swift.String);
    localizedDisplayName: Swift.String
    identifier: Swift.String
}