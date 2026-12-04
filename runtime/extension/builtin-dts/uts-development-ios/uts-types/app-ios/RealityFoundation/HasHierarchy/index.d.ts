import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export interface HasHierarchy<HasHierarchy>{
    parent: RealityKit.Entity
    /**
     * @paramLabel _
     * @paramLabel preservingWorldTransform
     */
    setParent<HasHierarchy>(param1: RealityKit.Entity, preservingWorldTransform: Swift.Bool): void;
    children: RealityKit.Entity.ChildCollection
    /**
     * @paramLabel _
     * @paramLabel preservingWorldTransform
     */
    addChild<HasHierarchy>(param1: RealityKit.Entity, preservingWorldTransform: Swift.Bool): void;
    /**
     * @paramLabel _
     * @paramLabel preservingWorldTransform
     */
    removeChild<HasHierarchy>(param1: RealityKit.Entity, preservingWorldTransform: Swift.Bool): void;
    /**
     * @paramLabel preservingWorldTransform
     */
    removeFromParent<HasHierarchy>(preservingWorldTransform: Swift.Bool): void;
}