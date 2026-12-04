import * as RealityFoundation from 'RealityFoundation';
import * as RealityKit from 'RealityKit';

export namespace CustomMaterial{
    export class CustomMaterialTexture{
        resource: RealityKit.TextureResource
        /**
         * @paramLabel _
         */
        constructor(param1: RealityKit.TextureResource);
        /**
         * @paramLabel _
         */
        constructor(param1: RealityFoundation.MaterialParameters.Texture);
    }
}