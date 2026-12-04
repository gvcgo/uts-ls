import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INStartAudioCallIntent extends Intents.INIntent{
    /**
     * @paramLabel destinationType
     * @paramLabel contacts
     */
    constructor(destinationType: Intents.INCallDestinationType, contacts: Intents.INPerson[]);
    destinationType: Intents.INCallDestinationType
    contacts: Intents.INPerson[]
    constructor();
    /**
     * @paramLabel contacts
     */
    constructor(contacts: Intents.INPerson[]);
}