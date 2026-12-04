import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Properties common to the 
 and 
 classes for measuring location and size.
 */
export interface SCNBoundingVolume<SCNBoundingVolume> extends NSObjectProtocol{
    /**
     * The minimum and maximum corner points of the object’s bounding box.
     */
    boundingBox: [SceneKit.SCNVector3, SceneKit.SCNVector3]
    /**
     * The center point and radius of the object’s bounding sphere.
     */
    boundingSphere: [SceneKit.SCNVector3, Swift.Float]
}