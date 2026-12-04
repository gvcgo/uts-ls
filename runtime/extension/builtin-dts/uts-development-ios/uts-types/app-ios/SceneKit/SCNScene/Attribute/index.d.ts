import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNScene{
    export class Attribute{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A floating-point value (in an 
 object) for the start time of the scene.
         */
        static startTime: SceneKit.SCNScene.Attribute
        /**
         * A floating-point value (in an 
 object) for the end time of the scene.
         */
        static endTime: SceneKit.SCNScene.Attribute
        /**
         * A floating-point value (in an 
 object) for the frame rate of the scene.
         */
        static frameRate: SceneKit.SCNScene.Attribute
        /**
         * An 
 structure (in an 
 object) specifying the orientation of the scene.
         */
        static upAxis: SceneKit.SCNScene.Attribute
    }
}