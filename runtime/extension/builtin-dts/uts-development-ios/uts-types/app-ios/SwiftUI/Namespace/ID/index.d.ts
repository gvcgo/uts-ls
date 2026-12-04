import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export namespace Namespace{
    export class ID{
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}