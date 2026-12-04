import * as VideoSubscriberAccount from 'VideoSubscriberAccount';
import * as Swift from 'Swift';

/**
 * The methods you use to respond to authentication view controller requests.
 */
export interface VSAccountManagerDelegate<VSAccountManagerDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate whether to authenticate the user with the selected provider. 
     * @paramLabel _
     * @paramLabel shouldAuthenticateAccountProviderWithIdentifier
     */
    accountManager<VSAccountManagerDelegate>(param1: VideoSubscriberAccount.VSAccountManager, shouldAuthenticateAccountProviderWithIdentifier: Swift.String): Swift.Bool;
}