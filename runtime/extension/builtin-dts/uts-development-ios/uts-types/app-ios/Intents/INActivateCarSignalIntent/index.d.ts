import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INActivateCarSignalIntent extends Intents.INIntent{
    /**
     * @paramLabel carName
     * @paramLabel signals
     */
    constructor(carName: Intents.INSpeakableString, signals: Intents.INCarSignalOptions);
    carName: Intents.INSpeakableString
    signals: Intents.INCarSignalOptions
    constructor();
}