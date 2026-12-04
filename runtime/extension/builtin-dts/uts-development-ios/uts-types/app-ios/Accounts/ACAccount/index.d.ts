import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Accounts from 'Accounts';

/**
 * The information associated with one of the user’s accounts.
 */
export class ACAccount extends ObjectiveC.NSObject{
    /**
     * Initializes a new account of the specified type.
     * @paramLabel accountType
     */
    constructor(accountType: Accounts.ACAccountType);
    /**
     * A unique identifier for this account.
     */
    identifier: Foundation.NSString
    /**
     * The type of service account.
     */
    accountType: Accounts.ACAccountType
    /**
     * A human-readable description of the account.
     */
    accountDescription: Swift.String
    /**
     * The username for this account.
     */
    username: Swift.String
    /**
     * The full name associated with the user account.
     */
    userFullName: Swift.String
    /**
     * The credential used to authenticate the user of this account.
     */
    credential: Accounts.ACAccountCredential
    /**
     * Initializes a new account of the specified type.
     */
    constructor();
}