import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';

/**
 * An anchor for a real-world 3D object that ARKit detects in the physical environment. 
 */
export class ARObjectAnchor extends ARKit.ARAnchor{
    /**
     * The detected object referenced by the object anchor.
     */
    referenceObject: ARKit.ARReferenceObject
}