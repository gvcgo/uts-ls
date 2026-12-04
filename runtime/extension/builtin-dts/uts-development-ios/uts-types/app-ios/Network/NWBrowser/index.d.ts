export * from "./State"
export * from "./Result"
export * from "./Descriptor"

import * as Dispatch from 'Dispatch';
import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * An object you use to browse for available network services.
 */
export class NWBrowser{
    /**
     * The description of the browser.
     */
    debugDescription: Swift.String
    /**
     * The service descriptor with which the browser was initialized.
     */
    descriptor: Network.NWBrowser.Descriptor
    /**
     * The parameters with which the browser was initialized.
     */
    parameters: Network.NWParameters
    /**
     * The current state of the browser.
     */
    state: Network.NWBrowser.State
    /**
     * The list of discovered services.
     */
    browseResults: Swift.Set<Network.NWBrowser.Result>
    /**
     * The queue on which browser events are delivered.
     */
    queue: Dispatch.DispatchQueue
    /**
     * A handler that receives browser state updates.
     */
    stateUpdateHandler: (param0: (Network.NWBrowser.State))=> void
    /**
     * A handler that delivers updates about discovered services.
     */
    browseResultsChangedHandler: (param0: [Swift.Set<Network.NWBrowser.Result>, Swift.Set<Network.NWBrowser.Result.Change>])=> void
    /**
     * Initializes a browser with a type of service to discover.
     * @paramLabel for
     * @paramLabel using
     */
    constructor(_for: Network.NWBrowser.Descriptor, using: Network.NWParameters);
    /**
     * Starts browsing for services, and sets the queue on which all browser events will be delivered.
     * @paramLabel queue
     */
    start(queue: Dispatch.DispatchQueue): void;
    /**
     * Stops browsing for services.
     */
    cancel(): void;
}