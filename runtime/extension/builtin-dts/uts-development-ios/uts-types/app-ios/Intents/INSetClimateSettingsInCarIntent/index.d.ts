import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetClimateSettingsInCarIntent extends Intents.INIntent{
    airCirculationMode: Intents.INCarAirCirculationMode
    relativeFanSpeedSetting: Intents.INRelativeSetting
    temperature: Foundation.Measurement<Foundation.UnitTemperature>
    relativeTemperatureSetting: Intents.INRelativeSetting
    climateZone: Intents.INCarSeat
    carName: Intents.INSpeakableString
    constructor();
    /**
     * @paramLabel enableFan
     * @paramLabel enableAirConditioner
     * @paramLabel enableClimateControl
     * @paramLabel enableAutoMode
     * @paramLabel airCirculationMode
     * @paramLabel fanSpeedIndex
     * @paramLabel fanSpeedPercentage
     * @paramLabel relativeFanSpeedSetting
     * @paramLabel temperature
     * @paramLabel relativeTemperatureSetting
     * @paramLabel climateZone
     * @paramLabel carName
     */
    constructor(enableFan: Swift.Bool, enableAirConditioner: Swift.Bool, enableClimateControl: Swift.Bool, enableAutoMode: Swift.Bool, airCirculationMode: Intents.INCarAirCirculationMode, fanSpeedIndex: Swift.Int, fanSpeedPercentage: Swift.Double, relativeFanSpeedSetting: Intents.INRelativeSetting, temperature: Foundation.Measurement<Foundation.UnitTemperature>, relativeTemperatureSetting: Intents.INRelativeSetting, climateZone: Intents.INCarSeat, carName: Intents.INSpeakableString);
    /**
     * @paramLabel enableFan
     * @paramLabel enableAirConditioner
     * @paramLabel enableClimateControl
     * @paramLabel enableAutoMode
     * @paramLabel airCirculationMode
     * @paramLabel fanSpeedIndex
     * @paramLabel fanSpeedPercentage
     * @paramLabel relativeFanSpeedSetting
     * @paramLabel temperature
     * @paramLabel relativeTemperatureSetting
     * @paramLabel climateZone
     */
    constructor(enableFan: Swift.Bool, enableAirConditioner: Swift.Bool, enableClimateControl: Swift.Bool, enableAutoMode: Swift.Bool, airCirculationMode: Intents.INCarAirCirculationMode, fanSpeedIndex: Swift.Int, fanSpeedPercentage: Swift.Double, relativeFanSpeedSetting: Intents.INRelativeSetting, temperature: Foundation.Measurement<Foundation.UnitTemperature>, relativeTemperatureSetting: Intents.INRelativeSetting, climateZone: Intents.INCarSeat);
    enableFan: Swift.Bool
    enableAirConditioner: Swift.Bool
    enableClimateControl: Swift.Bool
    enableAutoMode: Swift.Bool
    fanSpeedIndex: Swift.Int
    fanSpeedPercentage: Swift.Double
}