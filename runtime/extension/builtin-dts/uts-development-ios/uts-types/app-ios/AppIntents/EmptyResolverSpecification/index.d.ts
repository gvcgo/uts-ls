import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class EmptyResolverSpecification<Value>{
    constructor<Value>();
    makeIterator<Value>(): Swift.IndexingIterator;
    /**
     * @paramLabel into
     */
    hash<Value>(into: Swift.Hasher): void;
    hashValue: Swift.Int
}