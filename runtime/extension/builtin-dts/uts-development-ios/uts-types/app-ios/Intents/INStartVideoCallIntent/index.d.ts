import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INStartVideoCallIntent extends Intents.INIntent{
    /**
     * @paramLabel contacts
     */
    constructor(contacts: Intents.INPerson[]);
    contacts: Intents.INPerson[]
    constructor();
}