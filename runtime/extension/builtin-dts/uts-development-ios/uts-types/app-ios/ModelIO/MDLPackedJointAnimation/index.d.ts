import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLPackedJointAnimation extends ModelIO.MDLObject{
    jointPaths: Swift.String[]
    translations: ModelIO.MDLAnimatedVector3Array
    rotations: ModelIO.MDLAnimatedQuaternionArray
    scales: ModelIO.MDLAnimatedVector3Array
    /**
     * @paramLabel name
     * @paramLabel jointPaths
     */
    constructor(name: Swift.String, jointPaths: Swift.String[]);
    constructor();
}