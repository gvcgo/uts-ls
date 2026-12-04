import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';

export class MDLMaterialPropertyConnection extends ObjectiveC.NSObject{
    /**
     * @paramLabel output
     * @paramLabel input
     */
    constructor(output: ModelIO.MDLMaterialProperty, input: ModelIO.MDLMaterialProperty);
    output: ModelIO.MDLMaterialProperty
    input: ModelIO.MDLMaterialProperty
}