import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export namespace Entity{
    export class ComponentSet{
        /**
         * @paramLabel _
         */
        set<T>(param1: T): void;
        /**
         * @paramLabel _
         */
        set(param1: RealityKit.Component[]): void;
        /**
         * @paramLabel _
         */
        has(param1: RealityKit.Component.Type): Swift.Bool;
        /**
         * @paramLabel _
         */
        remove(param1: RealityKit.Component.Type): void;
        removeAll(): void;
        count: Swift.Int
    }
}