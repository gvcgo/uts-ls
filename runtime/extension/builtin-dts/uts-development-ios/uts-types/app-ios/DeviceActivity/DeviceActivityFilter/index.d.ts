export * from "./Devices"
export * from "./Users"
export * from "./SegmentInterval"

import * as Swift from 'Swift';
import * as DeviceActivity from 'DeviceActivity';

/**
 * A type that filters the device activity data to include in a report.
 */
export class DeviceActivityFilter{
    /**
     * The interval at which the system subdivides the report’s device activity data during a specified date interval.
     */
    segmentInterval: DeviceActivity.DeviceActivityFilter.SegmentInterval
    /**
     * The users to include in a report.
     */
    users: DeviceActivity.DeviceActivityFilter.Users
    /**
     * The devices to include in a report.
     */
    devices: DeviceActivity.DeviceActivityFilter.Devices
    /**
     * An optional set of applications to include in a report.
     */
    applications: Swift.Set<ManagedSettings.Token>
    /**
     * An optional set of categories to include in a report.
     */
    categories: Swift.Set<ManagedSettings.Token>
    /**
     * An optional set of web domains to include in a report.
     */
    webDomains: Swift.Set<ManagedSettings.Token>
    /**
     * Creates a new filter for the specified users and devices.
     * @paramLabel segment
     * @paramLabel users
     * @paramLabel devices
     * @paramLabel applications
     * @paramLabel categories
     * @paramLabel webDomains
     */
    constructor(segment: DeviceActivity.DeviceActivityFilter.SegmentInterval, users: DeviceActivity.DeviceActivityFilter.Users, devices: DeviceActivity.DeviceActivityFilter.Devices, applications: Swift.Set<ManagedSettings.Token>, categories: Swift.Set<ManagedSettings.Token>, webDomains: Swift.Set<ManagedSettings.Token>);
    /**
     * Creates a new filter for the specified users and devices.
     * @paramLabel segment
     * @paramLabel devices
     * @paramLabel applications
     * @paramLabel categories
     * @paramLabel webDomains
     */
    constructor(segment: DeviceActivity.DeviceActivityFilter.SegmentInterval, devices: DeviceActivity.DeviceActivityFilter.Devices, applications: Swift.Set<ManagedSettings.Token>, categories: Swift.Set<ManagedSettings.Token>, webDomains: Swift.Set<ManagedSettings.Token>);
}