import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export namespace PhysicallyBasedMaterial{
    export class ClearcoatRoughness{
        scale: Swift.Float
        texture: RealityFoundation.MaterialParameters.Texture
        static textureSemantic: RealityKit.TextureResource.Semantic
        /**
         * @paramLabel scale
         * @paramLabel texture
         */
        constructor(scale: Swift.Float, texture: RealityFoundation.MaterialParameters.Texture);
        /**
         * @paramLabel floatLiteral
         */
        constructor(floatLiteral: Swift.Float);
        /**
         * @paramLabel _
         */
        constructor(param1: RealityFoundation.CustomMaterial.ClearcoatRoughness);
    }
}