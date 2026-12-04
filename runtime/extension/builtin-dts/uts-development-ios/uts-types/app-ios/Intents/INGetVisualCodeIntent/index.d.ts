import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INGetVisualCodeIntent extends Intents.INIntent{
    /**
     * @paramLabel visualCodeType
     */
    constructor(visualCodeType: Intents.INVisualCodeType);
    visualCodeType: Intents.INVisualCodeType
    constructor();
}