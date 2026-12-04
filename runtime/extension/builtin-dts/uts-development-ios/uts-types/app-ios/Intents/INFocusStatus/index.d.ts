import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INFocusStatus extends ObjectiveC.NSObject{
    /**
     * @paramLabel isFocused
     */
    constructor(isFocused: Swift.Bool);
    isFocused: Swift.Bool
}