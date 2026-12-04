import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export namespace DisplayRepresentation{
    export class Image{
        /**
         * @paramLabel named
         * @paramLabel isTemplate
         */
        constructor(named: Swift.String, isTemplate: Swift.Bool);
        /**
         * @paramLabel systemName
         * @paramLabel isTemplate
         */
        constructor(systemName: Swift.String, isTemplate: Swift.Bool);
        /**
         * @paramLabel data
         * @paramLabel isTemplate
         */
        constructor(data: Foundation.Data, isTemplate: Swift.Bool);
        /**
         * @paramLabel url
         * @paramLabel isTemplate
         */
        constructor(url: Foundation.URL, isTemplate: Swift.Bool);
        /**
         * @paramLabel url
         * @paramLabel width
         * @paramLabel height
         * @paramLabel isTemplate
         */
        constructor(url: Foundation.URL, width: Swift.Double, height: Swift.Double, isTemplate: Swift.Bool);
    }
}