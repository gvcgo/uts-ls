import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterPowerSource extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     */
    readAttributeStatus(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOrder(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDescription(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiredAssessedInputVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiredAssessedInputFrequency(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiredCurrentType(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiredAssessedCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiredNominalVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiredMaximumCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiredPresent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveWiredFaults(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatPercentRemaining(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatTimeRemaining(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatChargeLevel(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatReplacementNeeded(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatReplaceability(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatPresent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveBatFaults(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatReplacementDescription(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatCommonDesignation(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatANSIDesignation(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatIECDesignation(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatApprovedChemistry(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatCapacity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatQuantity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatChargeState(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatTimeToFullCharge(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatFunctionalWhileCharging(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBatChargingCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveBatChargeFaults(_with: Matter.MTRReadParams): ;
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