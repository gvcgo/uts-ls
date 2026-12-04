export * from "./Iterator"

import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class MeshPartCollection{
    count: Swift.Int
    isEmpty: Swift.Bool
    constructor();
    /**
     * @paramLabel _
     */
    constructor(param1: RealityKit.MeshResource.Part[]);
    /**
     * @paramLabel _
     */
    insert(param1: RealityKit.MeshResource.Part): Swift.Bool;
    /**
     * @paramLabel _
     */
    update(param1: RealityKit.MeshResource.Part): RealityKit.MeshResource.Part;
    /**
     * @paramLabel id
     */
    remove(id: Swift.String): RealityKit.MeshResource.Part;
    removeAll(): void;
    makeIterator(): RealityFoundation.MeshPartCollection.Iterator;
    /**
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: RealityKit.MeshResource.Part[]);
}