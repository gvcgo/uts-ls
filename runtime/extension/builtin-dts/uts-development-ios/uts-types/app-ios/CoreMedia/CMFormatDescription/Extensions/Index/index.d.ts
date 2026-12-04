import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    export namespace Extensions{
        export class Index{
            /**
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            hashValue: Swift.Int
        }
    }
}