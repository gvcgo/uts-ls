import * as RealityKit from 'RealityKit';

export interface HasPerspectiveCamera<HasPerspectiveCamera> extends HasTransform{
    camera: RealityKit.PerspectiveCameraComponent
}