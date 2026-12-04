import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * The definition of a particle emitted by a CAEmitterLayer.
 */
export class CAEmitterCell extends ObjectiveC.NSObject{
    /**
     * Returns the default value of the property with the specified key. 
     * @paramLabel forKey
     */
    static defaultValue(forKey: Swift.String): any;
    /**
     * Returns a Boolean value indicating whether the value for a given key should be archived.
     * @paramLabel forKey
     */
    shouldArchiveValue(forKey: Swift.String): Swift.Bool;
    /**
     * The name of the cell.
     */
    name: Swift.String
    /**
     * A Boolean value indicating whether or not cells from this emitter are rendered.
     */
    isEnabled: Swift.Bool
    /**
     * The number of emitted objects created every second. Animatable.
     */
    birthRate: Swift.Float
    /**
     * The lifetime of the cell, in seconds. Animatable.
     */
    lifetime: Swift.Float
    /**
     * The mean value by which the 
 of the cell can vary. Animatable.
     */
    lifetimeRange: Swift.Float
    /**
     * The latitudinal orientation of the emission angle. Animatable.
     */
    emissionLatitude: CoreGraphics.CGFloat
    /**
     * The longitudinal orientation of the emission angle. Animatable.
     */
    emissionLongitude: CoreGraphics.CGFloat
    /**
     * The angle, in radians, defining a cone around the emission angle. Animatable.
     */
    emissionRange: CoreGraphics.CGFloat
    /**
     * The initial velocity of the cell. Animatable.
     */
    velocity: CoreGraphics.CGFloat
    /**
     * The amount by which the velocity of the cell can vary. Animatable.
     */
    velocityRange: CoreGraphics.CGFloat
    /**
     * The x component of an acceleration vector applied to cell.
     */
    xAcceleration: CoreGraphics.CGFloat
    /**
     * The y component of an acceleration vector applied to cell.
     */
    yAcceleration: CoreGraphics.CGFloat
    /**
     * The z component of an acceleration vector applied to cell.
     */
    zAcceleration: CoreGraphics.CGFloat
    /**
     * Specifies the scale factor applied to the cell. Animatable.
     */
    scale: CoreGraphics.CGFloat
    /**
     * Specifies the range over which the scale value can vary. Animatable.
     */
    scaleRange: CoreGraphics.CGFloat
    /**
     * The speed at which the scale changes over the lifetime of the cell. Animatable.
     */
    scaleSpeed: CoreGraphics.CGFloat
    /**
     * The rotational velocity, measured in radians per second, to apply to the cell. Animatable.
     */
    spin: CoreGraphics.CGFloat
    /**
     * The amount by which the spin of the cell can vary over its lifetime. Animatable.
     */
    spinRange: CoreGraphics.CGFloat
    /**
     * The color of each emitted object. Animatable.
     */
    color: CoreGraphics.CGColor
    /**
     * The amount by which the red color component of the cell can vary. Animatable.
     */
    redRange: Swift.Float
    /**
     * The amount by which the green color component of the cell can vary. Animatable.
     */
    greenRange: Swift.Float
    /**
     * The amount by which the blue color component of the cell can vary. Animatable.
     */
    blueRange: Swift.Float
    /**
     * The amount by which the alpha component of the cell can vary. Animatable.
     */
    alphaRange: Swift.Float
    /**
     * The speed, in seconds, at which the red color component changes over the lifetime of the cell. Animatable.
     */
    redSpeed: Swift.Float
    /**
     * The speed, in seconds, at which the green color component changes over the lifetime of the cell. Animatable.
     */
    greenSpeed: Swift.Float
    /**
     * The speed, in seconds, at which the blue color component changes over the lifetime of the cell. Animatable.
     */
    blueSpeed: Swift.Float
    /**
     * The speed, in seconds, at which the alpha component changes over the lifetime of the cell. Animatable.
     */
    alphaSpeed: Swift.Float
    /**
     * An object that provides the contents of the layer. Animatable.
     */
    contents: any
    /**
     * A rectangle (in the unit coordinate space) that specifies the portion of 
 that the receiver should draw. Animatable.
     */
    contentsRect: CoreFoundation.CGRect
    /**
     * The scale factor of the cell contents.
     */
    contentsScale: CoreGraphics.CGFloat
    /**
     * The filter used when reducing the size of the content.
     */
    minificationFilter: Swift.String
    /**
     * The filter used when increasing the size of the content.
     */
    magnificationFilter: Swift.String
    /**
     * The bias factor used by the minification filter to determine the levels of detail.
     */
    minificationFilterBias: Swift.Float
    /**
     * An optional array containing the sub-cells of this cell.
     */
    emitterCells: QuartzCore.CAEmitterCell[]
    /**
     * An optional dictionary containing additional style values that are not explicitly defined by the receiver.
     */
    style: 
    constructor();
}