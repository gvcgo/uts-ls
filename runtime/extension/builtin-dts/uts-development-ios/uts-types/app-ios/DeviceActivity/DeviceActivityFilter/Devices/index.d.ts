import * as Swift from 'Swift';
import * as DeviceActivity from 'DeviceActivity';

export namespace DeviceActivityFilter{
    /**
     * A type your app uses to indiciate which devices to include in a device activity report.
     */
    export class Devices{
        static all: DeviceActivity.DeviceActivityFilter.Devices
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.Set<DeviceActivity.DeviceActivityData.Device.Model>);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}