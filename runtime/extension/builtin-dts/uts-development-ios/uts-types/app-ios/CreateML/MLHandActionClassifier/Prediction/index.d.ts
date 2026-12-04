import * as Swift from 'Swift';

export namespace MLHandActionClassifier{
    /**
     * A collection of predictions, each paired with its confidence, for a
 
range of video frames.
     */
    export class Prediction{
        /**
         * The range of frame rates the hand action classifier used to make its
 
prediction.
         */
        frameRange: Swift.Range<Swift.Int>
        /**
         * An array of prediction labels and their confidences for a hand
 
action.
         */
        results: [Swift.String, Swift.Double][]
    }
}