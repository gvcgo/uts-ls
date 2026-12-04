import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterModeSelect extends Matter.MTRCluster{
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
    changeToMode(_with: Matter.MTRModeSelectClusterChangeToModeParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    changeToMode(_with: Matter.MTRModeSelectClusterChangeToModeParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeDescription(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeStandardNamespace(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSupportedModes(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeStartUpMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeStartUpMode(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeStartUpMode(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeOnMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeOnMode(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeOnMode(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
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