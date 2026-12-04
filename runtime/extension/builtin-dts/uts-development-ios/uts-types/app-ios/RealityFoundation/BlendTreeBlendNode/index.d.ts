import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class BlendTreeBlendNode{
    /**
     * @paramLabel sources
     * @paramLabel name
     * @paramLabel weight
     * @paramLabel isAdditive
     */
    constructor(sources: RealityFoundation.BlendTreeNode[], name: Swift.String, weight: RealityFoundation.BlendWeight, isAdditive: Swift.Bool);
    sources: RealityFoundation.BlendTreeNode[]
    isAdditive: Swift.Bool
    name: Swift.String
    weight: RealityFoundation.BlendWeight
}