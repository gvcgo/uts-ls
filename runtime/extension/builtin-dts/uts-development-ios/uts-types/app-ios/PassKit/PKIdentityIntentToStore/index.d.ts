import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that represents your intention to store an identity element or values derived from an identity element.
 */
export class PKIdentityIntentToStore extends ObjectiveC.NSObject{
    /**
     * An object that indicates your app won’t store a data element any longer than necessary to complete a request.
     */
    static willNotStore: PassKit.PKIdentityIntentToStore
    /**
     * An object that indicates your app may store a data element for an indefinite length of time.
     */
    static mayStore: PassKit.PKIdentityIntentToStore
    /**
     * An object that indicates your app may store a data element for the length of time you specify.
     * @paramLabel days
     */
    static mayStore(days: Swift.Int): PKIdentityIntentToStore;
}