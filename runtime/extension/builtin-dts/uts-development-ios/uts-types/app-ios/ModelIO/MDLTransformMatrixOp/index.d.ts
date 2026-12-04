import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLTransformMatrixOp extends ObjectiveC.NSObject{
    name: Swift.String
    animatedValue: ModelIO.MDLAnimatedMatrix4x4
    constructor();
}