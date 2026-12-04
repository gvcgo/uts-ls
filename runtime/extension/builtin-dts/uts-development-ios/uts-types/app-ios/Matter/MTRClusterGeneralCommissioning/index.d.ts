import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterGeneralCommissioning extends Matter.MTRCluster{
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
    armFailSafe(_with: Matter.MTRGeneralCommissioningClusterArmFailSafeParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRGeneralCommissioningClusterArmFailSafeResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    armFailSafe(_with: Matter.MTRGeneralCommissioningClusterArmFailSafeParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRGeneralCommissioningClusterArmFailSafeResponseParams;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    setRegulatoryConfigWith(param1: Matter.MTRGeneralCommissioningClusterSetRegulatoryConfigParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRGeneralCommissioningClusterSetRegulatoryConfigResponseParams, Error])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    setRegulatoryConfigWith(param1: Matter.MTRGeneralCommissioningClusterSetRegulatoryConfigParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRGeneralCommissioningClusterSetRegulatoryConfigResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    commissioningComplete(_with: Matter.MTRGeneralCommissioningClusterCommissioningCompleteParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRGeneralCommissioningClusterCommissioningCompleteResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    commissioningComplete(_with: Matter.MTRGeneralCommissioningClusterCommissioningCompleteParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRGeneralCommissioningClusterCommissioningCompleteResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    commissioningComplete(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRGeneralCommissioningClusterCommissioningCompleteResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    commissioningComplete(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRGeneralCommissioningClusterCommissioningCompleteResponseParams;
    /**
     * @paramLabel with
     */
    readAttributeBreadcrumb(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeBreadcrumb(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeBreadcrumb(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeBasicCommissioningInfo(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRegulatoryConfig(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLocationCapability(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSupportsConcurrentConnection(_with: Matter.MTRReadParams): ;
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