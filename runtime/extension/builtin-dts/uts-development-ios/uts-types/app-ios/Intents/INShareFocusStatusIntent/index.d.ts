import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INShareFocusStatusIntent extends Intents.INIntent{
    /**
     * @paramLabel focusStatus
     */
    constructor(focusStatus: Intents.INFocusStatus);
    focusStatus: Intents.INFocusStatus
    constructor();
}