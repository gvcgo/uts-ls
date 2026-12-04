import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';

/**
 * A three-dimensional shape (also called a model or mesh) that can be displayed in a scene, with attached materials that define its appearance.
 */
export class SCNGeometry extends ObjectiveC.NSObject{
    /**
     * A name associated with the geometry object.
     */
    name: Swift.String
    /**
     * An array of 
 objects that determine the geometry’s appearance when rendered.
     */
    materials: SceneKit.SCNMaterial[]
    /**
     * The first material attached to the geometry.
     */
    firstMaterial: SceneKit.SCNMaterial
    /**
     * Attaches a material to the geometry at the specified index.
     * @paramLabel _
     * @paramLabel at
     */
    insertMaterial(param1: SceneKit.SCNMaterial, at: Swift.Int): void;
    /**
     * Removes a material attached to the geometry.
     * @paramLabel at
     */
    removeMaterial(at: Swift.Int): void;
    /**
     * Replaces a material attached to the geometry with another.
     * @paramLabel at
     * @paramLabel with
     */
    replaceMaterial(at: Swift.Int, _with: SceneKit.SCNMaterial): void;
    /**
     * Returns the first material attached to the geometry with the specified name.
     * @paramLabel named
     */
    material(named: Swift.String): SceneKit.SCNMaterial;
    /**
     * Creates a new geometry built from the specified geometry sources and elements.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * An array of geometry sources that provide vertex data for the geometry.
     */
    sources: SceneKit.SCNGeometrySource[]
    /**
     * Returns the geometry sources for a specified semantic.
     * @paramLabel for
     */
    sources(_for: SceneKit.SCNGeometrySource.Semantic): SceneKit.SCNGeometrySource[];
    /**
     * An array of geometry elements that describe the geometry’s shape.
     */
    elements: SceneKit.SCNGeometryElement[]
    /**
     * The number of geometry elements in the geometry.
     */
    elementCount: Swift.Int
    /**
     * Returns the geometry element at a specified index.
     * @paramLabel at
     */
    element(at: Swift.Int): SceneKit.SCNGeometryElement;
    /**
     * An array of 
 objects for managing the geometry’s appearance when viewed from far away.
     */
    levelsOfDetail: SceneKit.SCNLevelOfDetail[]
    tessellator: SceneKit.SCNGeometryTessellator
    /**
     * The number of subdivisions SceneKit uses to smooth the geometry’s surface at render time.
     */
    subdivisionLevel: Swift.Int
    wantsAdaptiveSubdivision: Swift.Bool
    /**
     * The geometry element identifying which edges of the geometry’s surface should remain sharp after subdivision.
     */
    edgeCreasesElement: SceneKit.SCNGeometryElement
    /**
     * The geometry source specifying the smoothness or sharpness of edges after surface subdivision.
     */
    edgeCreasesSource: SceneKit.SCNGeometrySource
    /**
     * Creates a new geometry built from the specified geometry sources and elements.
     */
    constructor();
}