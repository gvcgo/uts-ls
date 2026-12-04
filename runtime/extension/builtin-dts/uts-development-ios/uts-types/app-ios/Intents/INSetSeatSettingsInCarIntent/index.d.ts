import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSetSeatSettingsInCarIntent extends Intents.INIntent{
    seat: Intents.INCarSeat
    relativeLevelSetting: Intents.INRelativeSetting
    carName: Intents.INSpeakableString
    constructor();
    /**
     * @paramLabel enableHeating
     * @paramLabel enableCooling
     * @paramLabel enableMassage
     * @paramLabel seat
     * @paramLabel level
     * @paramLabel relativeLevel
     * @paramLabel carName
     */
    constructor(enableHeating: Swift.Bool, enableCooling: Swift.Bool, enableMassage: Swift.Bool, seat: Intents.INCarSeat, level: Swift.Int, relativeLevel: Intents.INRelativeSetting, carName: Intents.INSpeakableString);
    /**
     * @paramLabel enableHeating
     * @paramLabel enableCooling
     * @paramLabel enableMassage
     * @paramLabel seat
     * @paramLabel level
     * @paramLabel relativeLevel
     */
    constructor(enableHeating: Swift.Bool, enableCooling: Swift.Bool, enableMassage: Swift.Bool, seat: Intents.INCarSeat, level: Swift.Int, relativeLevel: Intents.INRelativeSetting);
    enableHeating: Swift.Bool
    enableCooling: Swift.Bool
    enableMassage: Swift.Bool
    level: Swift.Int
}