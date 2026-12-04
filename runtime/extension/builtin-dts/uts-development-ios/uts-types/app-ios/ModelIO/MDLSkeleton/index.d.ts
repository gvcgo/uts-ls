import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLSkeleton extends ModelIO.MDLObject{
    jointPaths: Swift.String[]
    jointBindTransforms: ModelIO.MDLMatrix4x4Array
    jointRestTransforms: ModelIO.MDLMatrix4x4Array
    /**
     * @paramLabel name
     * @paramLabel jointPaths
     */
    constructor(name: Swift.String, jointPaths: Swift.String[]);
    constructor();
}