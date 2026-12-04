import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace MLModelCollection{
    /**
     * A model and its identifier within a model collection.
     */
    export class Entry extends ObjectiveC.NSObject{
        /**
         * The name of the model, which is unique to the collection.
         */
        modelIdentifier: Swift.String
        /**
         * The compiled model’s location on the device’s file system.
         */
        modelURL: Foundation.URL
        /**
         * Returns a Boolean value that indicates whether the two entries are equal.
         * @paramLabel to
         */
        isEqual(to: CoreML.MLModelCollection.Entry): Swift.Bool;
    }
}