import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';

/**
 * Mesh information stored in an efficient, array-based format.
 */
export class ARMeshGeometry extends ObjectiveC.NSObject{
    /**
     * The vertices of the mesh.
     */
    vertices: ARKit.ARGeometrySource
    /**
     * Rays that define which direction is outside for each face.
     */
    normals: ARKit.ARGeometrySource
    /**
     * An object that contains a buffer of vertex indices of the geometry's faces.
     */
    faces: ARKit.ARGeometryElement
    /**
     * Classification for each face in the mesh.
     */
    classification: ARKit.ARGeometrySource
}