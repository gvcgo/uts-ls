import * as RealityKit from 'RealityKit';

export interface HasSpotLight<HasSpotLight> extends HasTransform{
    light: RealityKit.SpotLightComponent
    shadow: RealityKit.SpotLightComponent.Shadow
}