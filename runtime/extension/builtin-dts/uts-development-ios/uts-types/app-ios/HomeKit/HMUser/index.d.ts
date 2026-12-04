import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A person in the home who may have access to control accessories and services in the home.
 */
export class HMUser extends ObjectiveC.NSObject{
    /**
     * The name of the user.
     */
    name: Swift.String
    /**
     * A unique identifier for the user.
     */
    uniqueIdentifier: Foundation.UUID
}