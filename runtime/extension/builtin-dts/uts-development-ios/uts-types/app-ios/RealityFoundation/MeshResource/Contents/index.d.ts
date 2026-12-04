import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export namespace MeshResource{
    export class Contents{
        models: RealityFoundation.MeshModelCollection
        instances: RealityFoundation.MeshInstanceCollection
        constructor();
    }
}