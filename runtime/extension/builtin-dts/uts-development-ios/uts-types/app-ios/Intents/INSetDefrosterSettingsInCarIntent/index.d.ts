import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSetDefrosterSettingsInCarIntent extends Intents.INIntent{
    defroster: Intents.INCarDefroster
    carName: Intents.INSpeakableString
    constructor();
    /**
     * @paramLabel enable
     * @paramLabel defroster
     * @paramLabel carName
     */
    constructor(enable: Swift.Bool, defroster: Intents.INCarDefroster, carName: Intents.INSpeakableString);
    /**
     * @paramLabel enable
     * @paramLabel defroster
     */
    constructor(enable: Swift.Bool, defroster: Intents.INCarDefroster);
    enable: Swift.Bool
}