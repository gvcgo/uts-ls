import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Options affecting the behavior of SceneKit hit-testing methods.
 */
export class SCNHitTestOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An option to search for objects only within the depth range of the current point of view.
     */
    static clipToZRange: SceneKit.SCNHitTestOption
    /**
     * An option to ignore faces not oriented toward the camera.
     */
    static backFaceCulling: SceneKit.SCNHitTestOption
    /**
     * An option to search for objects by bounding box only.
     */
    static boundingBoxOnly: SceneKit.SCNHitTestOption
    /**
     * An option to ignore child nodes when searching.
     */
    static ignoreChildNodes: SceneKit.SCNHitTestOption
    /**
     * The root of the node hierarchy to be searched.
     */
    static rootNode: SceneKit.SCNHitTestOption
    /**
     * An option to ignore hidden nodes when searching.
     */
    static ignoreHiddenNodes: SceneKit.SCNHitTestOption
    /**
     * An option to search only for objects matching a specified bitmask.
     */
    static categoryBitMask: SceneKit.SCNHitTestOption
    /**
     * An option for the number and order of hit test results to provide.
     */
    static searchMode: SceneKit.SCNHitTestOption
    static ignoreLightArea: SceneKit.SCNHitTestOption
    /**
     * An option to return only the first object found.
     */
    static firstFoundOnly: SceneKit.SCNHitTestOption
    /**
     * An option to sort the results of a hit-test.
     */
    static sortResults: SceneKit.SCNHitTestOption
}