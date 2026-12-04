import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export namespace MeshResource{
    export class Model{
        id: Swift.String
        parts: RealityFoundation.MeshPartCollection
        /**
         * @paramLabel id
         * @paramLabel parts
         */
        constructor(id: Swift.String, parts: RealityKit.MeshResource.Part[]);
        /**
         * @paramLabel id
         * @paramLabel descriptors
         */
        constructor(id: Swift.String, descriptors: RealityFoundation.MeshDescriptor[]);
    }
}