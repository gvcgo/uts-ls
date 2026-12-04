import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSetRadioStationIntent extends Intents.INIntent{
    radioType: Intents.INRadioType
    stationName: Swift.String
    channel: Swift.String
    constructor();
    /**
     * @paramLabel radioType
     * @paramLabel frequency
     * @paramLabel stationName
     * @paramLabel channel
     * @paramLabel presetNumber
     */
    constructor(radioType: Intents.INRadioType, frequency: Swift.Double, stationName: Swift.String, channel: Swift.String, presetNumber: Swift.Int);
    frequency: Swift.Double
    presetNumber: Swift.Int
}