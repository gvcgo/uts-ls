import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export namespace DirectionalLightComponent{
    export class Shadow{
        depthBias: Swift.Float
        maximumDistance: Swift.Float
        constructor();
        /**
         * @paramLabel maximumDistance
         * @paramLabel depthBias
         */
        constructor(maximumDistance: Swift.Float, depthBias: Swift.Float);
    }
}