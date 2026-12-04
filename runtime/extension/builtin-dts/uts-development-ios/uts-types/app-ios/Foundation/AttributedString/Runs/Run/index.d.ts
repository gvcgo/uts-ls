import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace AttributedString{
    export namespace Runs{
        export class Run{
            range: Swift.Range<Foundation.AttributedString.Index>
            description: Swift.String
            attributes: Foundation.AttributeContainer
        }
    }
}