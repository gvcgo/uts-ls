import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRContentLauncherSupportedStreamingProtocol{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static DASH: Matter.MTRContentLauncherSupportedStreamingProtocol
    static HLS: Matter.MTRContentLauncherSupportedStreamingProtocol
}