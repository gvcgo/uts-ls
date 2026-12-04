export * from "./Iterator"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A set of data samples collected simultaneously from multiple capture outputs.
 */
export class AVCaptureSynchronizedDataCollection extends ObjectiveC.NSObject{
    /**
     * Returns synchronized data captured by the specified capture output.
     * @paramLabel for
     */
    synchronizedData(_for: AVFoundation.AVCaptureOutput): AVFoundation.AVCaptureSynchronizedData;
    /**
     * The number of synchronized data objects in the collection.
     */
    count: Swift.Int
    /**
     * Creates an iterator across data in the collection.
     */
    makeIterator(): AVFoundation.AVCaptureSynchronizedDataCollection.Iterator;
}