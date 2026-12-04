import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class AnyMeshBuffer{
    id: RealityFoundation.MeshBuffers.Identifier
    count: Swift.Int
    rate: RealityFoundation.MeshBuffers.Rate
    elementType: RealityFoundation.MeshBuffers.ElementType
    /**
     * @paramLabel _
     */
    get<Value>(param1: Value): RealityFoundation.MeshBuffer<Value>;
}