import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * A structure for reporting Core Video time values.
 */
export class CVTime{
    constructor();
    /**
     * @paramLabel timeValue
     * @paramLabel timeScale
     * @paramLabel flags
     */
    constructor(timeValue: Swift.Int64, timeScale: Swift.Int32, flags: Swift.Int32);
}