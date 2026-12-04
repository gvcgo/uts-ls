import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * Data that’s protected by a persisted right.
 */
export class LASecret extends ObjectiveC.NSObject{
    /**
     * Retrieves data stored in a secret.
     * @paramLabel completion
     */
    loadData(completion: (param0: [Foundation.Data, Error])=> void): void;
    rawData: Foundation.Data
}