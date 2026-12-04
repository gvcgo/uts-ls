import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterElectricalMeasurement extends Matter.MTRCluster{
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
    getProfileInfoCommand(_with: Matter.MTRElectricalMeasurementClusterGetProfileInfoCommandParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    profileInfoCommand(_with: Matter.MTRElectricalMeasurementClusterGetProfileInfoCommandParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getProfileInfoCommand(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    profileInfoCommand(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getProfileCommand(_with: Matter.MTRElectricalMeasurementClusterGetMeasurementProfileCommandParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    profileCommand(_with: Matter.MTRElectricalMeasurementClusterGetMeasurementProfileCommandParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeMeasurementType(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcVoltageMin(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcVoltageMax(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcCurrentMin(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcCurrentMax(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcPower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcPowerMin(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcPowerMax(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcVoltageMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcVoltageDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcCurrentMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcCurrentDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcPowerMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDcPowerDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcFrequency(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcFrequencyMin(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcFrequencyMax(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNeutralCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTotalActivePower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTotalReactivePower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTotalApparentPower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasured1stHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasured3rdHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasured5thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasured7thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasured9thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasured11thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasuredPhase1stHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasuredPhase3rdHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasuredPhase5thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasuredPhase7thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasuredPhase9thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeasuredPhase11thHarmonicCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcFrequencyMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcFrequencyDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePowerMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePowerDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeHarmonicCurrentMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePhaseHarmonicCurrentMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstantaneousVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstantaneousLineCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstantaneousActiveCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstantaneousReactiveCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstantaneousPower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageMin(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageMax(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrent(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentMin(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentMax(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerMin(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerMax(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeReactivePower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeApparentPower(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePowerFactor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsVoltageMeasurementPeriod(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeAverageRmsVoltageMeasurementPeriod(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeAverageRmsVoltageMeasurementPeriod(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsUnderVoltageCounter(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeAverageRmsUnderVoltageCounter(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeAverageRmsUnderVoltageCounter(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeOverVoltagePeriod(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeRmsExtremeOverVoltagePeriod(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeRmsExtremeOverVoltagePeriod(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeUnderVoltagePeriod(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeRmsExtremeUnderVoltagePeriod(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeRmsExtremeUnderVoltagePeriod(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSagPeriod(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeRmsVoltageSagPeriod(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeRmsVoltageSagPeriod(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSwellPeriod(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeRmsVoltageSwellPeriod(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeRmsVoltageSwellPeriod(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeAcVoltageMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcVoltageDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcCurrentMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcCurrentDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcPowerMultiplier(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcPowerDivisor(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOverloadAlarmsMask(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeOverloadAlarmsMask(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeOverloadAlarmsMask(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeVoltageOverload(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentOverload(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcOverloadAlarmsMask(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeAcOverloadAlarmsMask(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeAcOverloadAlarmsMask(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeAcVoltageOverload(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcCurrentOverload(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcActivePowerOverload(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcReactivePowerOverload(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsOverVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsUnderVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeOverVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeUnderVoltage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSag(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSwell(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLineCurrentPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveCurrentPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeReactiveCurrentPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltagePhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageMinPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageMaxPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentMinPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentMaxPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerMinPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerMaxPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeReactivePowerPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeApparentPowerPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePowerFactorPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsVoltageMeasurementPeriodPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsOverVoltageCounterPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsUnderVoltageCounterPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeOverVoltagePeriodPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeUnderVoltagePeriodPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSagPeriodPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSwellPeriodPhaseB(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLineCurrentPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveCurrentPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeReactiveCurrentPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltagePhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageMinPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageMaxPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentMinPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsCurrentMaxPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerMinPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActivePowerMaxPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeReactivePowerPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeApparentPowerPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePowerFactorPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsVoltageMeasurementPeriodPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsOverVoltageCounterPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAverageRmsUnderVoltageCounterPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeOverVoltagePeriodPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsExtremeUnderVoltagePeriodPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSagPeriodPhaseC(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRmsVoltageSwellPeriodPhaseC(_with: Matter.MTRReadParams): ;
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