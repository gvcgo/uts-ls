import * as RealityKit from 'RealityKit';

export interface HasCollision<HasCollision> extends HasTransform{
    collision: RealityKit.CollisionComponent
}