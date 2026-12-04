import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

export class MLUpdateProgressEvent{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    static trainingBegin: CoreML.MLUpdateProgressEvent
    static epochEnd: CoreML.MLUpdateProgressEvent
    static miniBatchEnd: CoreML.MLUpdateProgressEvent
}