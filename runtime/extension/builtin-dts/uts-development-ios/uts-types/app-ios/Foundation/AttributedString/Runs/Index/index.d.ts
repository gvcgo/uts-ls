import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace AttributedString{
    export namespace Runs{
        export class Index{
            /**
             * @paramLabel to
             */
            distance(to: Foundation.AttributedString.Runs.Index): Swift.Int;
            /**
             * @paramLabel by
             */
            advanced(by: Swift.Int): Foundation.AttributedString.Runs.Index;
        }
    }
}