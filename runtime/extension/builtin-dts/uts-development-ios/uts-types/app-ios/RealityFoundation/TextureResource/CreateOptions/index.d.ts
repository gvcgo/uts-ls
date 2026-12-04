import * as RealityKit from 'RealityKit';

export namespace TextureResource{
    export class CreateOptions{
        semantic: RealityKit.TextureResource.Semantic
        mipmapsMode: RealityKit.TextureResource.MipmapsMode
        /**
         * @paramLabel semantic
         * @paramLabel mipmapsMode
         */
        constructor(semantic: RealityKit.TextureResource.Semantic, mipmapsMode: RealityKit.TextureResource.MipmapsMode);
    }
}