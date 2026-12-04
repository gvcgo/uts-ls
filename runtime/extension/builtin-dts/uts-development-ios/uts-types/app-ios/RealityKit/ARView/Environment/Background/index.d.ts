import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export namespace ARView{
    export namespace Environment{
        export class Background{
            /**
             * @paramLabel exposureCompensation
             */
            static cameraFeed(exposureCompensation: Swift.Float): RealityKit.ARView.Environment.Background;
            /**
             * @paramLabel _
             */
            static skybox(param1: RealityKit.EnvironmentResource): RealityKit.ARView.Environment.Background;
            /**
             * @paramLabel _
             */
            static color(param1: UIKit.UIColor): RealityKit.ARView.Environment.Background;
        }
    }
}