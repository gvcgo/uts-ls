import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAEmitterLayerEmitterShape{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Particles are emitted from a single point at (
, 
, 
)
     */
    static point: QuartzCore.CAEmitterLayerEmitterShape
    /**
     * Particles are emitted along a line from (
, 
, 
) to (
, 
, 
).
     */
    static line: QuartzCore.CAEmitterLayerEmitterShape
    /**
     * Particles are emitted from a rectangle with opposite corners [emitterPosition.x - emitterSize.width/2, emitterPosition.y - emitterSize.height/2, emitterZPosition], [emitterPosition.x + emitterSize.width/2, emitterPosition.y + emitterSize.height/2, emitterZPosition].
     */
    static rectangle: QuartzCore.CAEmitterLayerEmitterShape
    /**
     * Particles are emitted from a cuboid (3D rectangle) with opposite corners: [emitterPosition.x - emitterSize.width/2, emitterPosition.y - emitterSize.height/2, emitterZPosition - emitterDepth/2], [emitterPosition.x + emitterSize.width/2, emitterPosition.y + emitterSize.height/2, emitterZPosition+emitterDepth/2].
     */
    static cuboid: QuartzCore.CAEmitterLayerEmitterShape
    /**
     * Particles are emitted from a circle centered at (
, 
, 
) of radius 
.
     */
    static circle: QuartzCore.CAEmitterLayerEmitterShape
    /**
     * Particles are emitted from a sphere centered at (
, 
, 
) of radius 
.
     */
    static sphere: QuartzCore.CAEmitterLayerEmitterShape
}