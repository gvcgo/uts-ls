import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSetCarLockStatusIntent extends Intents.INIntent{
    carName: Intents.INSpeakableString
    constructor();
    /**
     * @paramLabel locked
     * @paramLabel carName
     */
    constructor(locked: Swift.Bool, carName: Intents.INSpeakableString);
    locked: Swift.Bool
}