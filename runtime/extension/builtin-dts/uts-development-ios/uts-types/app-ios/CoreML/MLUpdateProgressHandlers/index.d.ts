import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';

export class MLUpdateProgressHandlers extends ObjectiveC.NSObject{
    /**
     * @paramLabel forEvents
     * @paramLabel progressHandler
     * @paramLabel completionHandler
     */
    constructor(forEvents: CoreML.MLUpdateProgressEvent, progressHandler: (param0: (CoreML.MLUpdateContext))=> void, completionHandler: (param0: (CoreML.MLUpdateContext))=> void);
}