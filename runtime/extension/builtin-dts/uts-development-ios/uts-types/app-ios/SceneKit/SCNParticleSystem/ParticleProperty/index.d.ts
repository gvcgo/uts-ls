import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNParticleSystem{
    /**
     * Keys identifying properties of individual particles, used by the 
 dictionary and the 
 and 
 methods.
     */
    export class ParticleProperty{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The particle’s position vector in scene coordinate space.
         */
        static position: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The rotation angle, in radians, of the particle about its axis.
         */
        static angle: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s axis of rotation, expressed as a vector in the particle’s local coordinate space.
         */
        static rotationAxis: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s velocity vector in units (of scene coordinate space) per second.
         */
        static velocity: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s angular velocity (or rate of spin), in radians per second.
         */
        static angularVelocity: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The remaining time in the particle’s life span, in seconds.
         */
        static life: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s tint color, as a vector of red, green, blue, and alpha component values.
         */
        static color: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s opacity (or alpha value).
         */
        static opacity: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The width and height of the rendered particle image, in units of scene coordinate space.
         */
        static size: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The current frame index of the particle’s image animation.
         */
        static frame: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The rate, in frames per second, of the particle’s image animation.
         */
        static frameRate: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s restitution coefficient.
         */
        static bounce: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s electric charge, in coulombs.
         */
        static charge: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The particle’s friction coefficient.
         */
        static friction: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The location, in scene coordinate space, of a collision between a particle and a geometry in the scene.
         */
        static contactPoint: SceneKit.SCNParticleSystem.ParticleProperty
        /**
         * The normal vector, in scene coordinate space, of a collision between a particle and a geometry in the scene.
         */
        static contactNormal: SceneKit.SCNParticleSystem.ParticleProperty
    }
}