import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';

export class Selector{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    description: Swift.String
    customMirror: Swift.Mirror
}