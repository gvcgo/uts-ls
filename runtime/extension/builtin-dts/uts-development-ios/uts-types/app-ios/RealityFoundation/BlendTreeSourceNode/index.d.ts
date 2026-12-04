import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class BlendTreeSourceNode{
    /**
     * @paramLabel source
     * @paramLabel name
     * @paramLabel weight
     */
    constructor(source: RealityFoundation.AnimationDefinition, name: Swift.String, weight: RealityFoundation.BlendWeight);
    source: RealityFoundation.AnimationDefinition
    name: Swift.String
    weight: RealityFoundation.BlendWeight
}