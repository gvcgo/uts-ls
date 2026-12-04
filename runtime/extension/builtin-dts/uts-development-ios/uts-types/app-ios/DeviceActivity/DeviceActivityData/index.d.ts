export * from "./WebDomainActivity"
export * from "./User"
export * from "./Device"
export * from "./CategoryActivity"
export * from "./ApplicationActivity"
export * from "./ActivitySegment"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as DeviceActivity from 'DeviceActivity';

/**
 * Represents the activity of a 
 on a particular 
.
 */
export class DeviceActivityData{
    /**
     * The user associated with the activity report.
     */
    user: DeviceActivity.DeviceActivityData.User
    /**
     * The device associated with the activity report.
     */
    device: DeviceActivity.DeviceActivityData.Device
    /**
     * The segment interval of each 
 in 
.
     */
    segmentInterval: DeviceActivity.DeviceActivityFilter.SegmentInterval
    /**
     * The date when the system last updated the data for this device.
     */
    lastUpdatedDate: Foundation.Date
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