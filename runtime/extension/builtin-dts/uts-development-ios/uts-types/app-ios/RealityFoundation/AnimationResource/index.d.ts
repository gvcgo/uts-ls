import * as RealityFoundation from 'RealityFoundation';
import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class AnimationResource{
    name: Swift.String
    /**
     * @paramLabel duration
     */
    repeat(duration: Swift.Double): RealityKit.AnimationResource;
    /**
     * @paramLabel count
     */
    repeat(count: Swift.Int): RealityKit.AnimationResource;
    /**
     * @paramLabel with
     */
    static group(_with: RealityKit.AnimationResource[]): RealityKit.AnimationResource;
    /**
     * @paramLabel with
     */
    static sequence(_with: RealityKit.AnimationResource[]): RealityKit.AnimationResource;
    /**
     * @paramLabel with
     */
    static generate(_with: RealityFoundation.AnimationDefinition): RealityKit.AnimationResource;
    /**
     * @paramLabel in
     */
    store(_in: RealityKit.Entity): void;
    definition: RealityFoundation.AnimationDefinition
}