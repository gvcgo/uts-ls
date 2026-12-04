import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A connection between two node objects in an audio processing graph.
 */
export class AudioUnitNodeConnection{
    constructor();
    /**
     * @paramLabel sourceNode
     * @paramLabel sourceOutputNumber
     * @paramLabel destNode
     * @paramLabel destInputNumber
     */
    constructor(sourceNode: Swift.Int32, sourceOutputNumber: Swift.UInt32, destNode: Swift.Int32, destInputNumber: Swift.UInt32);
}