import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';

/**
 * The constraints for a sequence feature. 
 */
export class MLSequenceConstraint extends ObjectiveC.NSObject{
    /**
     * The description that all sequence elements must match.
     */
    valueDescription: CoreML.MLFeatureDescription
    /**
     * The range of values allowed for the sequence's length. 
     */
    countRange: Foundation._NSRange
    constructor();
}