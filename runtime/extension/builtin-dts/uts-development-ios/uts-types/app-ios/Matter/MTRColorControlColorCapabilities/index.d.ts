import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRColorControlColorCapabilities{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static hueSaturationSupported: Matter.MTRColorControlColorCapabilities
    static enhancedHueSupported: Matter.MTRColorControlColorCapabilities
    static colorLoopSupported: Matter.MTRColorControlColorCapabilities
    static xyAttributesSupported: Matter.MTRColorControlColorCapabilities
    static colorTemperatureSupported: Matter.MTRColorControlColorCapabilities
}