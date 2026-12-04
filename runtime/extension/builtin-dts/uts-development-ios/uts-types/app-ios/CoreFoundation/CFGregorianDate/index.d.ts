import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFGregorianDate{
    constructor();
    /**
     * @paramLabel year
     * @paramLabel month
     * @paramLabel day
     * @paramLabel hour
     * @paramLabel minute
     * @paramLabel second
     */
    constructor(year: Swift.Int32, month: Swift.Int8, day: Swift.Int8, hour: Swift.Int8, minute: Swift.Int8, second: Swift.Double);
}