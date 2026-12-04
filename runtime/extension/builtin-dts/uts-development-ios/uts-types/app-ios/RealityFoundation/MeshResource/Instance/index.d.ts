import * as RealityKit from 'RealityKit';
import * as simd from 'simd';
import * as Swift from 'Swift';

export namespace MeshResource{
    export class Instance{
        id: Swift.String
        model: Swift.String
        transform: simd.simd_float4x4
        /**
         * @paramLabel id
         * @paramLabel model
         * @paramLabel at
         */
        constructor(id: Swift.String, model: Swift.String, at: simd.simd_float4x4);
    }
}