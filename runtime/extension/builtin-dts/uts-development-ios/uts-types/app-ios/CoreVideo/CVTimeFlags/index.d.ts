import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

export class CVTimeFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int32);
    rawValue: Swift.Int32
    /**
     * The time value is unknown. 
     */
    static isIndefinite: CoreVideo.CVTimeFlags
}