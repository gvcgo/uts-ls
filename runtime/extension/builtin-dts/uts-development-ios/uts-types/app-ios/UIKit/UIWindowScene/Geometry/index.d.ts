import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

export namespace UIWindowScene{
    /**
     * An object that provides geometry information about the window scene.
     */
    export class Geometry extends ObjectiveC.NSObject{
        /**
         * The current interface orientation for the scene.
         */
        interfaceOrientation: UIKit.UIInterfaceOrientation
    }
}