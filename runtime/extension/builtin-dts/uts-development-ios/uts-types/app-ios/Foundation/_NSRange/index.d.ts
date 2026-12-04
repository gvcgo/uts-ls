import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class _NSRange{
    constructor();
    /**
     * @paramLabel location
     * @paramLabel length
     */
    constructor(location: Swift.Int, length: Swift.Int);
    /**
     * @paramLabel _
     * @paramLabel in
     */
    constructor<R, S>(param1: R, _in: S);
    /**
     * @paramLabel _
     * @paramLabel in
     */
    constructor<S>(param1: Foundation.AttributedString.MarkdownSourcePosition, _in: S);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    description: Swift.String
    debugDescription: Swift.String
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    lowerBound: Swift.Int
    upperBound: Swift.Int
    /**
     * @paramLabel _
     */
    contains(param1: Swift.Int): Swift.Bool;
    /**
     * @paramLabel _
     */
    formUnion(param1: Foundation._NSRange): void;
    /**
     * @paramLabel _
     */
    union(param1: Foundation._NSRange): Foundation._NSRange;
    /**
     * @paramLabel _
     */
    intersection(param1: Foundation._NSRange): Foundation._NSRange;
    /**
     * @paramLabel _
     */
    constructor<R, R.Bound>(param1: R);
    /**
     * @paramLabel _
     * @paramLabel in
     */
    constructor<R, S>(param1: R, _in: S);
    toRange(): Swift.Range<Swift.Int>;
    customMirror: Swift.Mirror
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}