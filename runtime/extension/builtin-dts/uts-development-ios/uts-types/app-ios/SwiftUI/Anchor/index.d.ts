export * from "./Source"

import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class Anchor<Value>{
    /**
     * @paramLabel into
     */
    hash<Value>(into: Swift.Hasher): void;
    hashValue: Swift.Int
}