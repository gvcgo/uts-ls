import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterPumpConfigurationAndControl extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     */
    readAttributeMaxPressure(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxSpeed(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxFlow(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinConstPressure(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxConstPressure(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinCompPressure(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxCompPressure(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinConstSpeed(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxConstSpeed(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinConstFlow(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxConstFlow(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinConstTemp(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxConstTemp(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePumpStatus(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeEffectiveOperationMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeEffectiveControlMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCapacity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSpeed(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLifetimeRunningHours(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeLifetimeRunningHours(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeLifetimeRunningHours(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributePower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLifetimeEnergyConsumed(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeLifetimeEnergyConsumed(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeLifetimeEnergyConsumed(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeOperationMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeOperationMode(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeOperationMode(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeControlMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeControlMode(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeControlMode(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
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