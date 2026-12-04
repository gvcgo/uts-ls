import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';

export class MDLMaterialPropertyGraph extends ModelIO.MDLMaterialPropertyNode{
    /**
     * @paramLabel nodes
     * @paramLabel connections
     */
    constructor(nodes: ModelIO.MDLMaterialPropertyNode[], connections: ModelIO.MDLMaterialPropertyConnection[]);
    evaluate(): void;
    nodes: ModelIO.MDLMaterialPropertyNode[]
    connections: ModelIO.MDLMaterialPropertyConnection[]
    /**
     * @paramLabel inputs
     * @paramLabel outputs
     * @paramLabel evaluationFunction
     */
    constructor(inputs: ModelIO.MDLMaterialProperty[], outputs: ModelIO.MDLMaterialProperty[], evaluationFunction: (param0: (ModelIO.MDLMaterialPropertyNode))=> void);
}