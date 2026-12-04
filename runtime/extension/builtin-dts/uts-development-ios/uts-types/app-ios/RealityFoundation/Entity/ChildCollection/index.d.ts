export * from "./IndexingIterator"

import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export namespace Entity{
    export class ChildCollection{
        makeIterator(): RealityKit.Entity.ChildCollection.IndexingIterator<RealityKit.Entity.ChildCollection>;
        startIndex: Swift.Int
        endIndex: Swift.Int
        /**
         * @paramLabel after
         */
        index(after: Swift.Int): Swift.Int;
        /**
         * @paramLabel _
         * @paramLabel preservingWorldTransform
         */
        append(param1: RealityKit.Entity, preservingWorldTransform: Swift.Bool): void;
        /**
         * @paramLabel contentsOf
         * @paramLabel preservingWorldTransforms
         */
        append(contentsOf: RealityKit.Entity[], preservingWorldTransforms: Swift.Bool): void;
        /**
         * @paramLabel contentsOf
         * @paramLabel preservingWorldTransforms
         */
        append<S, S.Element>(contentsOf: S, preservingWorldTransforms: Swift.Bool): void;
        /**
         * @paramLabel contentsOf
         * @paramLabel preservingWorldTransforms
         */
        append(contentsOf: RealityKit.Entity.ChildCollection, preservingWorldTransforms: Swift.Bool): void;
        /**
         * @paramLabel _
         * @paramLabel preservingWorldTransform
         */
        remove(param1: RealityKit.Entity, preservingWorldTransform: Swift.Bool): void;
        /**
         * @paramLabel at
         * @paramLabel preservingWorldTransform
         */
        remove(at: Swift.Int, preservingWorldTransform: Swift.Bool): void;
        /**
         * @paramLabel keepCapacity
         * @paramLabel preservingWorldTransforms
         */
        removeAll(keepCapacity: Swift.Bool, preservingWorldTransforms: Swift.Bool): void;
        /**
         * @paramLabel preservingWorldTransforms
         */
        removeAll(preservingWorldTransforms: Swift.Bool): void;
        /**
         * @paramLabel _
         * @paramLabel preservingWorldTransforms
         */
        replaceAll(param1: RealityKit.Entity[], preservingWorldTransforms: Swift.Bool): void;
        /**
         * @paramLabel _
         * @paramLabel preservingWorldTransforms
         */
        replaceAll<S, S.Element>(param1: S, preservingWorldTransforms: Swift.Bool): void;
        description: Swift.String
    }
}