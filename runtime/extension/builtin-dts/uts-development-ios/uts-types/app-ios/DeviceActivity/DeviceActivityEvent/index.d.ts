export * from "./Name"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as DeviceActivity from 'DeviceActivity';

/**
 * An event that represents an application, category, or website activity.
 */
export class DeviceActivityEvent{
    /**
     * Creates a new event.
     * @paramLabel applications
     * @paramLabel categories
     * @paramLabel webDomains
     * @paramLabel threshold
     */
    constructor(applications: Swift.Set<ManagedSettings.Token>, categories: Swift.Set<ManagedSettings.Token>, webDomains: Swift.Set<ManagedSettings.Token>, threshold: Foundation.DateComponents);
    /**
     * The applications that the event includes.
     */
    applications: Swift.Set<ManagedSettings.Token>
    /**
     * The categories that the event includes.
     */
    categories: Swift.Set<ManagedSettings.Token>
    /**
     * The web domains that the event includes.
     */
    webDomains: Swift.Set<ManagedSettings.Token>
    /**
     * A Boolean value that indicates whether the event includes all applications, categories, and web domains.
     */
    includesAllActivity: Swift.Bool
    /**
     * The amount of time to monitor the provided applications, categories, and web domains.
     */
    threshold: Foundation.DateComponents
}