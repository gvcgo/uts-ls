export * from "./__Unnamed_union_nodeInteraction"

import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes the interaction between two node objects.
 */
export class AUNodeInteraction{
    constructor();
    /**
     * @paramLabel nodeInteractionType
     * @paramLabel nodeInteraction
     */
    constructor(nodeInteractionType: Swift.UInt32, nodeInteraction: AudioToolbox.AUNodeInteraction.__Unnamed_union_nodeInteraction);
}