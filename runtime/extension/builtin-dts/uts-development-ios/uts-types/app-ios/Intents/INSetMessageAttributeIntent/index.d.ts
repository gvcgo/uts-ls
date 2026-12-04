import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSetMessageAttributeIntent extends Intents.INIntent{
    /**
     * @paramLabel identifiers
     * @paramLabel attribute
     */
    constructor(identifiers: Swift.String[], attribute: Intents.INMessageAttribute);
    identifiers: Swift.String[]
    attribute: Intents.INMessageAttribute
    constructor();
}