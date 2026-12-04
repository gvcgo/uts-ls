import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INPersonHandle extends ObjectiveC.NSObject{
    value: Swift.String
    type: Intents.INPersonHandleType
    label: Intents.INPersonHandleLabel
    /**
     * @paramLabel value
     * @paramLabel type
     * @paramLabel label
     */
    constructor(value: Swift.String, type: Intents.INPersonHandleType, label: Intents.INPersonHandleLabel);
    /**
     * @paramLabel value
     * @paramLabel type
     */
    constructor(value: Swift.String, type: Intents.INPersonHandleType);
}