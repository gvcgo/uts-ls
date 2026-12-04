import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export namespace NavigationPath{
    export class CodableRepresentation{
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
    }
}