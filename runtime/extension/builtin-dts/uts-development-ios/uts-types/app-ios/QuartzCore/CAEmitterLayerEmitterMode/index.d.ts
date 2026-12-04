import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAEmitterLayerEmitterMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Particles are emitted from points on the particle emitter. 
     */
    static points: QuartzCore.CAEmitterLayerEmitterMode
    /**
     * Particles are emitted from the outline of the particle emitter.
     */
    static outline: QuartzCore.CAEmitterLayerEmitterMode
    /**
     * Particles are emitted from the surface of the particle emitter.
     */
    static surface: QuartzCore.CAEmitterLayerEmitterMode
    /**
     * Particles are emitted from the a position within the particle emitter.
     */
    static volume: QuartzCore.CAEmitterLayerEmitterMode
}