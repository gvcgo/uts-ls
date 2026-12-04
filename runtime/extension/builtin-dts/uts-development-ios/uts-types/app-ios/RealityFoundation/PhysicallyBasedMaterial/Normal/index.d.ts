import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export namespace PhysicallyBasedMaterial{
    export class Normal{
        texture: RealityFoundation.MaterialParameters.Texture
        static textureSemantic: RealityKit.TextureResource.Semantic
        /**
         * @paramLabel texture
         */
        constructor(texture: RealityFoundation.MaterialParameters.Texture);
        /**
         * @paramLabel _
         */
        constructor(param1: RealityFoundation.CustomMaterial.Normal);
    }
}