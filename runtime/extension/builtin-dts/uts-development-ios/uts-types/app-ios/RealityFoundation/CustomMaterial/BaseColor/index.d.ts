import * as RealityFoundation from 'RealityFoundation';

export namespace CustomMaterial{
    export class BaseColor{
        texture: RealityFoundation.CustomMaterial.CustomMaterialTexture
        /**
         * @paramLabel _
         */
        constructor(param1: RealityFoundation.PhysicallyBasedMaterial.BaseColor);
    }
}