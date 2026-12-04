import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

export namespace UIWindowScene{
    export namespace GeometryPreferences{
        /**
         * An object that represents the geometry preferences for a window scene in an app built with Mac Catalyst.
         */
        export class Mac extends UIKit.UIWindowScene.GeometryPreferences{
            /**
             * Initializes a new window scene geometry preferences object.
             */
            constructor();
            /**
             * Initializes a new window scene geometry preferences object.
             * @paramLabel systemFrame
             */
            constructor(systemFrame: CoreFoundation.CGRect);
            /**
             * The preferred frame of the scene, in system coordinates.
             */
            systemFrame: CoreFoundation.CGRect
        }
    }
}