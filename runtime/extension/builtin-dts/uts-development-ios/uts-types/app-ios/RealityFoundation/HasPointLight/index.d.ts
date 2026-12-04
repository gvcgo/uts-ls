import * as RealityKit from 'RealityKit';

export interface HasPointLight<HasPointLight> extends HasTransform{
    light: RealityKit.PointLightComponent
}