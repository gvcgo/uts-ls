import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';

export class MDLMaterialPropertyNode extends ObjectiveC.NSObject{
    /**
     * @paramLabel inputs
     * @paramLabel outputs
     * @paramLabel evaluationFunction
     */
    constructor(inputs: ModelIO.MDLMaterialProperty[], outputs: ModelIO.MDLMaterialProperty[], evaluationFunction: (param0: (ModelIO.MDLMaterialPropertyNode))=> void);
    evaluationFunction: (param0: (ModelIO.MDLMaterialPropertyNode))=> void
    inputs: ModelIO.MDLMaterialProperty[]
    outputs: ModelIO.MDLMaterialProperty[]
}