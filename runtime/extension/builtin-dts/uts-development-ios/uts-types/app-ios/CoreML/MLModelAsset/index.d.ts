import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';

/**
 * An abstraction of a compiled Core ML model asset.
 */
export class MLModelAsset extends ObjectiveC.NSObject{
    /**
     * Creates a model asset from an in-memory model specification.
     * @paramLabel specification
     */
    constructor(specification: Foundation.Data);
}