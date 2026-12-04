import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAFrameRateRange{
    constructor();
    /**
     * @paramLabel minimum
     * @paramLabel maximum
     * @paramLabel __preferred
     */
    constructor(minimum: Swift.Float, maximum: Swift.Float, __preferred: Swift.Float);
    static default: QuartzCore.CAFrameRateRange
    /**
     * @paramLabel minimum
     * @paramLabel maximum
     * @paramLabel preferred
     */
    constructor(minimum: Swift.Float, maximum: Swift.Float, preferred: Swift.Float);
    preferred: Swift.Float
}