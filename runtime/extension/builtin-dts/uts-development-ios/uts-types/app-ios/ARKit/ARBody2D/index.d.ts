import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';

/**
 * The screen-space representation of a person ARKit recognizes in the camera feed. 
 */
export class ARBody2D extends ObjectiveC.NSObject{
    /**
     * An object that contains the screen position of a body's joints. 
     */
    skeleton: ARKit.ARSkeleton2D
}