import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Photos from 'Photos';

export class PHContentEditingOutput extends ObjectiveC.NSObject{
    /**
     * @paramLabel contentEditingInput
     */
    constructor(contentEditingInput: Photos.PHContentEditingInput);
    adjustmentData: Photos.PHAdjustmentData
    renderedContentURL: Foundation.URL
    constructor();
    /**
     * @paramLabel placeholderForCreatedAsset
     */
    constructor(placeholderForCreatedAsset: Photos.PHObjectPlaceholder);
}