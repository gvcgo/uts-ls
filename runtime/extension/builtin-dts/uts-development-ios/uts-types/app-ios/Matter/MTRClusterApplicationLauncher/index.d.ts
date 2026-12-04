import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterApplicationLauncher extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    launchApp(_with: Matter.MTRApplicationLauncherClusterLaunchAppParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRApplicationLauncherClusterLauncherResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    launchApp(_with: Matter.MTRApplicationLauncherClusterLaunchAppParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRApplicationLauncherClusterLauncherResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stopApp(_with: Matter.MTRApplicationLauncherClusterStopAppParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRApplicationLauncherClusterLauncherResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stopApp(_with: Matter.MTRApplicationLauncherClusterStopAppParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRApplicationLauncherClusterLauncherResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    hideApp(_with: Matter.MTRApplicationLauncherClusterHideAppParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRApplicationLauncherClusterLauncherResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    hideApp(_with: Matter.MTRApplicationLauncherClusterHideAppParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRApplicationLauncherClusterLauncherResponseParams;
    /**
     * @paramLabel with
     */
    readAttributeCatalogList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentApp(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeCurrentApp(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeCurrentApp(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeGeneratedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcceptedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttributeList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFeatureMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeClusterRevision(_with: Matter.MTRReadParams): ;
}