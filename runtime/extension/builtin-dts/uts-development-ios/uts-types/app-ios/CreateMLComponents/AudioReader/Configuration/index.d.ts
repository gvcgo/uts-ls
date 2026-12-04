import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace AudioReader{
    export class Configuration{
        frameCount: Swift.Int
        constructor();
        /**
         * @paramLabel frameCount
         */
        constructor(frameCount: Swift.Int);
    }
}