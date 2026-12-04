import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INImage extends ObjectiveC.NSObject{
    /**
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * @paramLabel _
     */
    static systemImageNamed(param1: Swift.String): INImage;
    /**
     * @paramLabel imageData
     */
    constructor(imageData: Foundation.Data);
    /**
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * @paramLabel url
     * @paramLabel width
     * @paramLabel height
     */
    constructor(url: Foundation.URL, width: Swift.Double, height: Swift.Double);
    constructor();
}