import * as CoreGraphics from 'CoreGraphics';
import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class PointLightComponent{
    intensity: Swift.Float
    attenuationRadius: Swift.Float
    /**
     * @paramLabel cgColor
     * @paramLabel intensity
     * @paramLabel attenuationRadius
     */
    constructor(cgColor: CoreGraphics.CGColor, intensity: Swift.Float, attenuationRadius: Swift.Float);
}