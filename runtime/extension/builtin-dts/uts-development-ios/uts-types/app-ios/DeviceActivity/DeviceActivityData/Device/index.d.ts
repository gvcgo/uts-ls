export * from "./Model"

import * as DeviceActivity from 'DeviceActivity';
import * as Swift from 'Swift';

export namespace DeviceActivityData{
    /**
     * A device for which to report activity data.
     */
    export class Device{
        name: Swift.String
        model: DeviceActivity.DeviceActivityData.Device.Model
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}