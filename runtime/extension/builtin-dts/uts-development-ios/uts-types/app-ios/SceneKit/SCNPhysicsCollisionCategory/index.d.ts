import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Default values for a physics body’s 
 and 
 properties.
 */
export class SCNPhysicsCollisionCategory{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The default 
 value for dynamic and kinematic bodies.
     */
    static default: SceneKit.SCNPhysicsCollisionCategory
    /**
     * The default 
 value for static bodies.
     */
    static static: SceneKit.SCNPhysicsCollisionCategory
    /**
     * This is the default value for a physics body’s 
 property.
     */
    static all: SceneKit.SCNPhysicsCollisionCategory
}