export * from "./ShapeType"
export * from "./Option"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

/**
 * An abstraction of a physics body’s solid volume for tuning collision detection.
 */
export class SCNPhysicsShape extends ObjectiveC.NSObject{
    /**
     * Creates a new physics shape by combining others.
     * @paramLabel geometry
     * @paramLabel options
     */
    constructor(geometry: SceneKit.SCNGeometry, options: );
    /**
     * Creates a new physics shape by combining others.
     * @paramLabel node
     * @paramLabel options
     */
    constructor(node: SceneKit.SCNNode, options: );
    /**
     * Creates a new physics shape by combining others.
     * @paramLabel shapes
     * @paramLabel transforms
     */
    constructor(shapes: SceneKit.SCNPhysicsShape[], transforms: Foundation.NSValue[]);
    /**
     * The options dictionary that was used to create the shape.
     */
    options: 
    /**
     * The object that was used to create the shape.
     */
    sourceObject: any
    /**
     * The array of transforms that was used to create a compound shape.
     */
    transforms: Foundation.NSValue[]
    /**
     * Creates a new physics shape by combining others.
     */
    constructor();
}