import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export interface HasModel<HasModel> extends HasTransform{
    model: RealityKit.ModelComponent
    modelDebugOptions: RealityKit.ModelDebugOptionsComponent
    jointNames: Swift.String[]
    jointTransforms: RealityKit.Transform[]
}