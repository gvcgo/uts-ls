import * as RealityKit from 'RealityKit';

export interface HasDirectionalLight<HasDirectionalLight> extends HasTransform{
    light: RealityKit.DirectionalLightComponent
    shadow: RealityKit.DirectionalLightComponent.Shadow
}