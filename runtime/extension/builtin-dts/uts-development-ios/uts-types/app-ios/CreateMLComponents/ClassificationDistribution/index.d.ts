import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class ClassificationDistribution<Label>{
    mostLikelyLabel: Label
    labelsSortedByProbability: Label[]
    startIndex: Swift.Int
    endIndex: Swift.Int
    /**
     * @paramLabel _
     */
    constructor<Label, C>(param1: C);
    /**
     * @paramLabel _
     */
    topLabels<Label>(param1: Swift.Int): Label[];
    /**
     * @paramLabel after
     */
    index<Label>(after: Swift.Int): Swift.Int;
    /**
     * @paramLabel before
     */
    index<Label>(before: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     */
    map<Label, T>(param1: (param0: (CreateMLComponents.Classification<Label>))=> CreateMLComponents.Classification<T>): CreateMLComponents.ClassificationDistribution<T>;
    /**
     * @paramLabel into
     */
    hash<Label>(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel to
     */
    encode<Label>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Label>(from: Swift.Decoder);
}