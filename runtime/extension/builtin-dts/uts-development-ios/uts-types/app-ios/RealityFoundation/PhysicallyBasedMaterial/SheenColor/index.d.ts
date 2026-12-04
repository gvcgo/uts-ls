import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export namespace PhysicallyBasedMaterial{
    export class SheenColor{
        texture: RealityFoundation.MaterialParameters.Texture
        static textureSemantic: RealityKit.TextureResource.Semantic
    }
}