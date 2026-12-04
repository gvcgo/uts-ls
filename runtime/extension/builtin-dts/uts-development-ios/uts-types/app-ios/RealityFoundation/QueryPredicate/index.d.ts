import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export class QueryPredicate<Value>{
    /**
     * @paramLabel _
     */
    static has<Value, T>(param1: T): RealityFoundation.QueryPredicate<RealityKit.Entity>;
}