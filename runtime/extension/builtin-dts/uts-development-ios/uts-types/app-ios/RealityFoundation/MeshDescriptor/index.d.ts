export * from "./Primitives"
export * from "./Materials"

import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class MeshDescriptor{
    /**
     * @paramLabel name
     */
    constructor(name: Swift.String);
    name: Swift.String
    materials: RealityFoundation.MeshDescriptor.Materials
    primitives: RealityFoundation.MeshDescriptor.Primitives
    buffers: 
}