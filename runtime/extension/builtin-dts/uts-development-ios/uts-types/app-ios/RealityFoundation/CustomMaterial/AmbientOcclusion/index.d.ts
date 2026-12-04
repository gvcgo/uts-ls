import * as RealityFoundation from 'RealityFoundation';

export namespace CustomMaterial{
    export class AmbientOcclusion{
        texture: RealityFoundation.CustomMaterial.CustomMaterialTexture
        /**
         * @paramLabel texture
         */
        constructor(texture: RealityFoundation.CustomMaterial.CustomMaterialTexture);
        /**
         * @paramLabel _
         */
        constructor(param1: RealityFoundation.PhysicallyBasedMaterial.AmbientOcclusion);
    }
}