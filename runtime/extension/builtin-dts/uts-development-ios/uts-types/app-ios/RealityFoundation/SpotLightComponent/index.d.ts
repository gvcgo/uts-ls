export * from "./Shadow"

import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class SpotLightComponent{
    intensity: Swift.Float
    innerAngleInDegrees: Swift.Float
    outerAngleInDegrees: Swift.Float
    attenuationRadius: Swift.Float
}