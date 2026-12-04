import * as Dispatch from 'Dispatch';
import * as Network from 'Network';

/**
 * An observer that you use to monitor and react to network changes.
 */
export class NWPathMonitor{
    /**
     * The currently available network path observed by the path monitor.
     */
    currentPath: Network.NWPath
    /**
     * A handler that receives network path updates.
     */
    pathUpdateHandler: (param0: (Network.NWPath))=> void
    /**
     * Starts monitoring path changes, and sets a queue on which to deliver path events.
     * @paramLabel queue
     */
    start(queue: Dispatch.DispatchQueue): void;
    /**
     * Stops receiving network path updates.
     */
    cancel(): void;
    /**
     * The queue on which path events are delivered.
     */
    queue: Dispatch.DispatchQueue
    /**
     * Initializes a path monitor to observe interface types that are not explicitly prohibited.
     */
    constructor();
    /**
     * Initializes a path monitor to observe interface types that are not explicitly prohibited.
     * @paramLabel requiredInterfaceType
     */
    constructor(requiredInterfaceType: Network.NWInterface.InterfaceType);
    /**
     * Initializes a path monitor to observe interface types that are not explicitly prohibited.
     * @paramLabel prohibitedInterfaceTypes
     */
    constructor(prohibitedInterfaceTypes: Network.NWInterface.InterfaceType[]);
}