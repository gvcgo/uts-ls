import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as IdentityLookup from 'IdentityLookup';

export class ILClassificationResponse extends ObjectiveC.NSObject{
    action: IdentityLookup.ILClassificationAction
    userString: Swift.String
    userInfo: 
    /**
     * @paramLabel action
     */
    constructor(action: IdentityLookup.ILClassificationAction);
}