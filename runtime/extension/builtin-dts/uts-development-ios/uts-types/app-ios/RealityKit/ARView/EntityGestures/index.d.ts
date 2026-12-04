import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export namespace ARView{
    /**
     * The set of possible entity gesture recognizers.
     */
    export class EntityGestures{
        /**
         * The corresponding value of the raw type.
         */
        rawValue: Swift.Int
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        /**
         * A single touch pan gesture used to move entities along their
 
anchoring plane.
         */
        static translation: RealityKit.ARView.EntityGestures
        /**
         * A multitouch gesture used to rotate an entity.
         */
        static rotation: RealityKit.ARView.EntityGestures
        /**
         * A pinch gesture used to scale an entity.
         */
        static scale: RealityKit.ARView.EntityGestures
        /**
         * All gesture types.
         */
        static all: RealityKit.ARView.EntityGestures
    }
}