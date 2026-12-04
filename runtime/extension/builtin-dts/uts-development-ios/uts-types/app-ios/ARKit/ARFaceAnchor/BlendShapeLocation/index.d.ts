import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

export namespace ARFaceAnchor{
    /**
     * Identifiers for specific facial features, for use with coefficients describing the relative movements of those features.
     */
    export class BlendShapeLocation{
        /**
         * Creates a blend shape location.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The coefficient describing downward movement of the outer portion of the left eyebrow.  
         */
        static browDownLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing downward movement of the outer portion of the right eyebrow.  
         */
        static browDownRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the inner portion of both eyebrows.
         */
        static browInnerUp: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the outer portion of the left eyebrow.  
         */
        static browOuterUpLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the outer portion of the right eyebrow.
         */
        static browOuterUpRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing outward movement of both cheeks.
         */
        static cheekPuff: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the cheek around and below the left eye.
         */
        static cheekSquintLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the cheek around and below the right eye.
         */
        static cheekSquintRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing closure of the eyelids over the left eye.
         */
        static eyeBlinkLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing closure of the eyelids over the right eye.
         */
        static eyeBlinkRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the left eyelids consistent with a downward gaze.
         */
        static eyeLookDownLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the right eyelids consistent with a downward gaze.
         */
        static eyeLookDownRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the left eyelids consistent with a rightward gaze.
         */
        static eyeLookInLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the right eyelids consistent with a leftward gaze.
         */
        static eyeLookInRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the left eyelids consistent with a leftward gaze.
         */
        static eyeLookOutLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the right eyelids consistent with a rightward gaze.
         */
        static eyeLookOutRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the left eyelids consistent with an upward gaze.
         */
        static eyeLookUpLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the right eyelids consistent with an upward gaze.
         */
        static eyeLookUpRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing contraction of the face around the left eye.
         */
        static eyeSquintLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing contraction of the face around the right eye.
         */
        static eyeSquintRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing a widening of the eyelids around the left eye.
         */
        static eyeWideLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing a widening of the eyelids around the right eye.
         */
        static eyeWideRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing forward movement of the lower jaw.
         */
        static jawForward: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing leftward movement of the lower jaw.
         */
        static jawLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing an opening of the lower jaw.
         */
        static jawOpen: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing rightward movement of the lower jaw.
         */
        static jawRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing closure of the lips 
.
         */
        static mouthClose: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing backward movement of the left corner of the mouth.
         */
        static mouthDimpleLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing backward movement of the right corner of the mouth.
         */
        static mouthDimpleRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing downward movement of the left corner of the mouth.
         */
        static mouthFrownLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing downward movement of the right corner of the mouth.
         */
        static mouthFrownRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing contraction of both lips into an open shape.
         */
        static mouthFunnel: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing leftward movement of both lips together.
         */
        static mouthLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing downward movement of the lower lip on the left side.
         */
        static mouthLowerDownLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing downward movement of the lower lip on the right side.
         */
        static mouthLowerDownRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward compression of the lower lip on the left side.
         */
        static mouthPressLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward compression of the lower lip on the right side.
         */
        static mouthPressRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing contraction and compression of both closed lips.
         */
        static mouthPucker: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing rightward movement of both lips together.
         */
        static mouthRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the lower lip toward the inside of the mouth.
         */
        static mouthRollLower: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing movement of the upper lip toward the inside of the mouth.
         */
        static mouthRollUpper: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing outward movement of the lower lip.
         */
        static mouthShrugLower: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing outward movement of the upper lip.
         */
        static mouthShrugUpper: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the left corner of the mouth.
         */
        static mouthSmileLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the right corner of the mouth.
         */
        static mouthSmileRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing leftward movement of the left corner of the mouth.
         */
        static mouthStretchLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing rightward movement of the left corner of the mouth.
         */
        static mouthStretchRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the upper lip on the left side.
         */
        static mouthUpperUpLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing upward movement of the upper lip on the right side.
         */
        static mouthUpperUpRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing a raising of the left side of the nose around the nostril.
         */
        static noseSneerLeft: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing a raising of the right side of the nose around the nostril.
         */
        static noseSneerRight: ARKit.ARFaceAnchor.BlendShapeLocation
        /**
         * The coefficient describing extension of the tongue.
         */
        static tongueOut: ARKit.ARFaceAnchor.BlendShapeLocation
    }
}