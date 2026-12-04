export * from "./Sampler"

import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';
import * as RealityKit from 'RealityKit';

export namespace MaterialParameters{
    export class Texture{
        resource: RealityKit.TextureResource
        sampler: RealityFoundation.MaterialParameters.Texture.Sampler
        uvIndex: Swift.Int
        /**
         * @paramLabel _
         * @paramLabel sampler
         */
        constructor(param1: RealityKit.TextureResource, sampler: RealityFoundation.MaterialParameters.Texture.Sampler);
        /**
         * @paramLabel _
         */
        constructor(param1: RealityKit.TextureResource);
    }
}