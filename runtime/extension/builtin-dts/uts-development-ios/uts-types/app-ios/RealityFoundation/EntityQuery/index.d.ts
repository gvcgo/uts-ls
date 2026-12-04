import * as RealityFoundation from 'RealityFoundation';

export class EntityQuery{
    constructor();
    /**
     * @paramLabel where
     */
    constructor(where: RealityFoundation.QueryPredicate<RealityKit.Entity>);
}