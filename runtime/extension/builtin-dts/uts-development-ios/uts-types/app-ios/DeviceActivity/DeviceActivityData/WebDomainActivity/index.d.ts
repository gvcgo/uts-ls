import * as DeviceActivity from 'DeviceActivity';
import * as Swift from 'Swift';
import * as ManagedSettings from 'ManagedSettings';

export namespace DeviceActivityData{
    export class WebDomainActivity{
        /**
         * The web domain that accumulated the activity.
         */
        webDomain: ManagedSettings.WebDomain
        /**
         * The total activity for this web domain.
         */
        totalActivityDuration: Swift.Double
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}