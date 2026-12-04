import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRChannelFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static channelList: Matter.MTRChannelFeature
    static lineupInfo: Matter.MTRChannelFeature
}