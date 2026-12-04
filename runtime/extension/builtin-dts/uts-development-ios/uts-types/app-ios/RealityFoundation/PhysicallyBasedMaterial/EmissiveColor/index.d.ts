import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export namespace PhysicallyBasedMaterial{
    export class EmissiveColor{
        texture: RealityFoundation.MaterialParameters.Texture
        static textureSemantic: RealityKit.TextureResource.Semantic
        /**
         * @paramLabel _
         */
        constructor(param1: RealityFoundation.CustomMaterial.EmissiveColor);
    }
}