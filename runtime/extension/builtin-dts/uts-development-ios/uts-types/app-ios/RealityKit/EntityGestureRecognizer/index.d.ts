import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export interface EntityGestureRecognizer<EntityGestureRecognizer>{
    /**
     * The entity the receiver is associated with
     */
    entity: RealityKit.HasCollision
    /**
     * Returns the unprojected location of the gesture represented by the receiver in the space of the given entity.
     * @paramLabel in
     */
    location<EntityGestureRecognizer>(_in: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * Returns the unprojected location of the gesture represented by the receiver in the space of the given entity.
     * @paramLabel in
     */
    location<EntityGestureRecognizer>(_in: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
}