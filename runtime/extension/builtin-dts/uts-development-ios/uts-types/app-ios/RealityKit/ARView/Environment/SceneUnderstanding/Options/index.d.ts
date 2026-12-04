import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export namespace ARView{
    export namespace Environment{
        export namespace SceneUnderstanding{
            export class Options{
                rawValue: Swift.UInt32
                static occlusion: RealityKit.ARView.Environment.SceneUnderstanding.Options
                static receivesLighting: RealityKit.ARView.Environment.SceneUnderstanding.Options
                static collision: RealityKit.ARView.Environment.SceneUnderstanding.Options
                static physics: RealityKit.ARView.Environment.SceneUnderstanding.Options
                static default: RealityKit.ARView.Environment.SceneUnderstanding.Options
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: Swift.UInt32);
            }
        }
    }
}