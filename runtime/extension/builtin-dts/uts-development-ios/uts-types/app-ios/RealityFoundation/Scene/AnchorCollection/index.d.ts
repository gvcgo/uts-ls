import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export namespace Scene{
    export class AnchorCollection{
        makeIterator(): RealityKit.Entity.ChildCollection.IndexingIterator<RealityKit.Scene.AnchorCollection>;
        startIndex: Swift.Int
        endIndex: Swift.Int
        /**
         * @paramLabel after
         */
        index(after: Swift.Int): Swift.Int;
        /**
         * @paramLabel _
         */
        append(param1: RealityKit.Scene.AnchorCollection.Element): void;
        /**
         * @paramLabel contentsOf
         */
        append(contentsOf: RealityKit.Scene.AnchorCollection.Element[]): void;
        /**
         * @paramLabel contentsOf
         */
        append<S, S.Element>(contentsOf: S): void;
        /**
         * @paramLabel _
         */
        remove(param1: RealityKit.Scene.AnchorCollection.Element): void;
        /**
         * @paramLabel at
         */
        remove(at: Swift.Int): void;
        /**
         * @paramLabel keepCapacity
         */
        removeAll(keepCapacity: Swift.Bool): void;
        removeAll(): void;
        /**
         * @paramLabel _
         */
        replaceAll(param1: RealityKit.Scene.AnchorCollection.Element[]): void;
        /**
         * @paramLabel _
         */
        replaceAll<S, S.Element>(param1: S): void;
        description: Swift.String
    }
}