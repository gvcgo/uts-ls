import * as RealityFoundation from 'RealityFoundation';
import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export namespace MeshResource{
    export class Part{
        id: Swift.String
        materialIndex: Swift.Int
        /**
         * @paramLabel id
         * @paramLabel materialIndex
         */
        constructor(id: Swift.String, materialIndex: Swift.Int);
        triangleIndices: RealityFoundation.MeshBuffer<Swift.UInt32>
        buffers: 
    }
}