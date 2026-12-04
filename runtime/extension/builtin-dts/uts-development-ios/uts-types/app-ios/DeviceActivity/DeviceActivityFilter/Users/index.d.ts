import * as Swift from 'Swift';
import * as DeviceActivity from 'DeviceActivity';

export namespace DeviceActivityFilter{
    /**
     * A type your app uses to indicate which users to include in a device activity report.
     */
    export class Users{
        static children: DeviceActivity.DeviceActivityFilter.Users
        static all: DeviceActivity.DeviceActivityFilter.Users
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}