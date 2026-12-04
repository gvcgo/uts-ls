export * from "./Iterator"

import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class MeshModelCollection{
    count: Swift.Int
    isEmpty: Swift.Bool
    constructor();
    /**
     * @paramLabel _
     */
    constructor(param1: RealityKit.MeshResource.Model[]);
    /**
     * @paramLabel _
     */
    insert(param1: RealityKit.MeshResource.Model): Swift.Bool;
    /**
     * @paramLabel _
     */
    update(param1: RealityKit.MeshResource.Model): RealityKit.MeshResource.Model;
    /**
     * @paramLabel id
     */
    remove(id: Swift.String): RealityKit.MeshResource.Model;
    removeAll(): void;
    makeIterator(): RealityFoundation.MeshModelCollection.Iterator;
    /**
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: RealityKit.MeshResource.Model[]);
}