import * as ObjectiveC from 'ObjectiveC';
import * as Accounts from 'Accounts';
import * as Swift from 'Swift';

/**
 * An object that encapsulates information about all accounts of a particular type.
 */
export class ACAccountType extends ObjectiveC.NSObject{
    /**
     * A human-readable description of the account type.
     */
    accountTypeDescription: Swift.String
    /**
     * The unique identifier for the account type.
     */
    identifier: Swift.String
    /**
     * A Boolean value indicating whether the user granted the application access to accounts of this type.
     */
    accessGranted: Swift.Bool
    constructor();
}