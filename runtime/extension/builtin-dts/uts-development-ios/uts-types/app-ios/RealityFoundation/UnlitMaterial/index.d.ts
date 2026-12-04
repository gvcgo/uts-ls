import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export class UnlitMaterial{
    color: RealityFoundation.PhysicallyBasedMaterial.BaseColor
    constructor();
    opacityThreshold: Swift.Float
    blending: RealityFoundation.PhysicallyBasedMaterial.Blending
}