import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export namespace ARView{
    export namespace Environment{
        export class ImageBasedLight{
            resource: RealityKit.EnvironmentResource
            intensityExponent: Swift.Float
        }
    }
}