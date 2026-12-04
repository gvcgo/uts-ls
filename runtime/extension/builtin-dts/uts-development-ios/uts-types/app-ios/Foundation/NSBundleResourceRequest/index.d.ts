import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A resource manager you use to download content hosted on the App Store at the time your app needs it.
 */
export class NSBundleResourceRequest extends ObjectiveC.NSObject{
    /**
     * Initializes a resource request for managing the on-demand resources marked with any of the set of specified tags. The managed resources are loaded into the specified bundle.
     * @paramLabel tags
     */
    constructor(tags: Swift.Set<Swift.String>);
    /**
     * Initializes a resource request for managing the on-demand resources marked with any of the set of specified tags. The managed resources are loaded into the specified bundle.
     * @paramLabel tags
     * @paramLabel bundle
     */
    constructor(tags: Swift.Set<Swift.String>, bundle: Foundation.Bundle);
    /**
     * A hint to the system of the relative priority of the resource request.
     */
    loadingPriority: Swift.Double
    /**
     * A set of strings, with each string specifying a tag used to mark on-demand resources managed by the request. (read-only)
     */
    tags: Swift.Set<Swift.String>
    /**
     * A reference to the bundle used for storing the downloaded resources. (read-only)
     */
    bundle: Foundation.Bundle
    /**
     * Requests access to the resources marked with the managed tags. If any of the resources are not on the device, they are requested from the App Store.
     * @paramLabel completionHandler
     */
    beginAccessingResources(completionHandler: (param0: (Error))=> void): void;
    /**
     * Requests access to the resources marked with the managed tags. If any of the resources are not on the device, they are requested from the App Store.
     */
    beginAccessingResources(): void;
    /**
     * Checks whether the resources marked with the tags managed by the request are already on the device. If all of the resources are on the device, you can begin accessing those resources.
     * @paramLabel completionHandler
     */
    conditionallyBeginAccessingResources(completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Checks whether the resources marked with the tags managed by the request are already on the device. If all of the resources are on the device, you can begin accessing those resources.
     */
    conditionallyBeginAccessingResources(): Swift.Bool;
    /**
     * Informs the system that you have finished accessing the resources marked with the tags managed by the request.
     */
    endAccessingResources(): void;
    /**
     * A reference to the progress object associated with the specified resource request. (read-only)
     */
    progress: Foundation.Progress
}