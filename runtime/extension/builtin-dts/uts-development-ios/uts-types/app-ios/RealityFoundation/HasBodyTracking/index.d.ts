import * as RealityKit from 'RealityKit';

export interface HasBodyTracking<HasBodyTracking> extends HasTransform{
    bodyTracking: RealityKit.BodyTrackingComponent
}