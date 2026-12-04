import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';

/**
 * The methods that the system invokes when data service changes occur.
 */
export interface CTTelephonyNetworkInfoDelegate<CTTelephonyNetworkInfoDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate when the identifier changes for the service that’s currently providing data.
     * @paramLabel _
     */
    dataServiceIdentifierDidChange<CTTelephonyNetworkInfoDelegate>(param1: Swift.String): void;
}