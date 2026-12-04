import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

export namespace UIWindowScene{
    export namespace GeometryPreferences{
        /**
         * An object that represents the geometry preferences for a window scene in an iOS app.
         */
        export class iOS extends UIKit.UIWindowScene.GeometryPreferences{
            /**
             * Initializes a new window scene geometry preferences object.
             */
            constructor();
            /**
             * Initializes a new window scene geometry preferences object.
             * @paramLabel interfaceOrientations
             */
            constructor(interfaceOrientations: UIKit.UIInterfaceOrientationMask);
            /**
             * The preferred interface orientations for the scene.
             */
            interfaceOrientations: UIKit.UIInterfaceOrientationMask
        }
    }
}