export * from "./Iterator"

import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class MeshInstanceCollection{
    count: Swift.Int
    isEmpty: Swift.Bool
    constructor();
    /**
     * @paramLabel _
     */
    constructor(param1: RealityKit.MeshResource.Instance[]);
    /**
     * @paramLabel _
     */
    insert(param1: RealityKit.MeshResource.Instance): Swift.Bool;
    /**
     * @paramLabel _
     */
    update(param1: RealityKit.MeshResource.Instance): RealityKit.MeshResource.Instance;
    /**
     * @paramLabel id
     */
    remove(id: Swift.String): RealityKit.MeshResource.Instance;
    removeAll(): void;
    makeIterator(): RealityFoundation.MeshInstanceCollection.Iterator;
    /**
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: RealityKit.MeshResource.Instance[]);
}