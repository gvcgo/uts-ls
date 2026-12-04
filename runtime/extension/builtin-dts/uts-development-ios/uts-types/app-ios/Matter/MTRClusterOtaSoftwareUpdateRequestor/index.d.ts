import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterOtaSoftwareUpdateRequestor extends Matter.MTRCluster{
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
    announceOtaProvider(_with: Matter.MTROtaSoftwareUpdateRequestorClusterAnnounceOtaProviderParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    announceOtaProvider(_with: Matter.MTROtaSoftwareUpdateRequestorClusterAnnounceOtaProviderParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeDefaultOtaProviders(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeDefaultOtaProviders(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeDefaultOtaProviders(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeUpdatePossible(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeUpdateState(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeUpdateStateProgress(_with: Matter.MTRReadParams): ;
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