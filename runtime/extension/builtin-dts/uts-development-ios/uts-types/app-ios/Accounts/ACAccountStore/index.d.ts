import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Accounts from 'Accounts';
import * as Foundation from 'Foundation';

/**
 * The object you use to request, manage, and store the user’s account information.
 */
export class ACAccountStore extends ObjectiveC.NSObject{
    /**
     * The accounts managed by this account store.
     */
    accounts: Foundation.NSArray
    /**
     * Returns the account with the specified identifier.
     * @paramLabel withIdentifier
     */
    account(withIdentifier: Swift.String): Accounts.ACAccount;
    /**
     * Returns an account type that matches the specified identifier.
     * @paramLabel withAccountTypeIdentifier
     */
    accountType(withAccountTypeIdentifier: Swift.String): Accounts.ACAccountType;
    /**
     * Returns all accounts of the specified type.
     * @paramLabel with
     */
    accounts(_with: Accounts.ACAccountType): ;
    /**
     * Saves an account to the Accounts database.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    saveAccount(param1: Accounts.ACAccount, withCompletionHandler: Accounts.ACAccountStoreSaveCompletionHandler): void;
    /**
     * Saves an account to the Accounts database.
     * @paramLabel _
     */
    saveAccount(param1: Accounts.ACAccount): Swift.Bool;
    /**
     * Obtains permission to access protected user properties.
     * @paramLabel with
     * @paramLabel options
     * @paramLabel completion
     */
    requestAccessToAccounts(_with: Accounts.ACAccountType, options: , completion: Accounts.ACAccountStoreRequestAccessCompletionHandler): void;
    /**
     * Obtains permission to access protected user properties.
     * @paramLabel with
     * @paramLabel options
     */
    requestAccessToAccounts(_with: Accounts.ACAccountType, options: ): Swift.Bool;
    /**
     * Renews account credentials when the credentials are no longer valid.
     * @paramLabel for
     * @paramLabel completion
     */
    renewCredentials(_for: Accounts.ACAccount, completion: Accounts.ACAccountStoreCredentialRenewalHandler): void;
    /**
     * Renews account credentials when the credentials are no longer valid.
     * @paramLabel for
     */
    renewCredentials(_for: Accounts.ACAccount): Accounts.ACAccountCredentialRenewResult;
    /**
     * Removes an account from the account store.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    removeAccount(param1: Accounts.ACAccount, withCompletionHandler: Accounts.ACAccountStoreRemoveCompletionHandler): void;
    /**
     * Removes an account from the account store.
     * @paramLabel _
     */
    removeAccount(param1: Accounts.ACAccount): Swift.Bool;
    constructor();
}