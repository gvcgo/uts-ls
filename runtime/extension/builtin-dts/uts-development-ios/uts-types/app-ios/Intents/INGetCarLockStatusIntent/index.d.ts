import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INGetCarLockStatusIntent extends Intents.INIntent{
    /**
     * @paramLabel carName
     */
    constructor(carName: Intents.INSpeakableString);
    carName: Intents.INSpeakableString
    constructor();
}