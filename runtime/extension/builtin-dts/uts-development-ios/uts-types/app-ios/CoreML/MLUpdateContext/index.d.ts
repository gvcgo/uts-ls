import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';

export class MLUpdateContext extends ObjectiveC.NSObject{
    task: CoreML.MLUpdateTask
    model: CoreML.MLModel
    event: CoreML.MLUpdateProgressEvent
    metrics: 
    parameters: 
    constructor();
}