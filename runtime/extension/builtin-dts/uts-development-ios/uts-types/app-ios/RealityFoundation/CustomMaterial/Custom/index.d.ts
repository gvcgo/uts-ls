import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export namespace CustomMaterial{
    export class Custom{
        value: Swift.SIMD4<Swift.Float>
        texture: RealityFoundation.CustomMaterial.CustomMaterialTexture
        /**
         * @paramLabel value
         * @paramLabel texture
         */
        constructor(value: Swift.SIMD4<Swift.Float>, texture: RealityFoundation.CustomMaterial.CustomMaterialTexture);
    }
}