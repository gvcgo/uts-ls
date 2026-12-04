import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export namespace CustomMaterial{
    export class ClearcoatRoughness{
        scale: Swift.Float
        texture: RealityFoundation.CustomMaterial.CustomMaterialTexture
        /**
         * @paramLabel scale
         * @paramLabel texture
         */
        constructor(scale: Swift.Float, texture: RealityFoundation.CustomMaterial.CustomMaterialTexture);
        /**
         * @paramLabel floatLiteral
         */
        constructor(floatLiteral: Swift.Float);
        /**
         * @paramLabel _
         */
        constructor(param1: RealityFoundation.PhysicallyBasedMaterial.ClearcoatRoughness);
    }
}