import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export class SimpleMaterial{
    color: RealityFoundation.PhysicallyBasedMaterial.BaseColor
    roughness: RealityKit.MaterialScalarParameter
    metallic: RealityKit.MaterialScalarParameter
    constructor();
}