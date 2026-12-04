import * as GroupActivities from 'GroupActivities';
import * as Swift from 'Swift';

/**
 * Options for how to broadcast media on the shared communications channel.
 */
export class BroadcastOptions{
    /**
     * The raw value.
     */
    rawValue: Swift.Int
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    /**
     * An option to mirror video on its vertical axis.
     */
    static mirroredVideo: GroupActivities.BroadcastOptions
}