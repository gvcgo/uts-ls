import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

/**
 * An object that manages the relationship between skeletal animations and the nodes and geometries they animate.
 */
export class SCNSkinner extends ObjectiveC.NSObject{
    /**
     * The root node of the skinner object’s animation skeleton.
     */
    skeleton: SceneKit.SCNNode
    /**
     * Creates a skinner object with the specified visible geometry and skeleton information.
     * @paramLabel baseGeometry
     * @paramLabel bones
     * @paramLabel boneInverseBindTransforms
     * @paramLabel boneWeights
     * @paramLabel boneIndices
     */
    constructor(baseGeometry: SceneKit.SCNGeometry, bones: SceneKit.SCNNode[], boneInverseBindTransforms: Foundation.NSValue[], boneWeights: SceneKit.SCNGeometrySource, boneIndices: SceneKit.SCNGeometrySource);
    /**
     * The geometry whose surface the skinner’s animation skeleton deforms.
     */
    baseGeometry: SceneKit.SCNGeometry
    /**
     * The coordinate transformation for the skinner’s geometry in its default state.
     */
    baseGeometryBindTransform: SceneKit.SCNMatrix4
    /**
     * The default transforms for the animation skeleton’s bone nodes.
     */
    boneInverseBindTransforms: Foundation.NSValue[]
    /**
     * The control nodes of the animation skeleton.
     */
    bones: SceneKit.SCNNode[]
    /**
     * The geometry source that defines the influence of each bone on the positions the geometry’s vertices.
     */
    boneWeights: SceneKit.SCNGeometrySource
    /**
     * The geometry source defining the mapping from bone indices in skeleton data to the skinner’s bones array.
     */
    boneIndices: SceneKit.SCNGeometrySource
    /**
     * Creates a skinner object with the specified visible geometry and skeleton information.
     */
    constructor();
}