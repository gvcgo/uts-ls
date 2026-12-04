import * as Swift from 'Swift';
import * as Self from 'Self';

export interface OptionSet<OptionSet> extends SetAlgebra, ExpressibleByArrayLiteral, Equatable, RawRepresentable{
    /**
     * Creates a new option set from the given raw value.
     * @paramLabel rawValue
     */
    constructor<OptionSet>(rawValue: Self.RawValue);
    /**
     * @paramLabel _
     */
    union<OptionSet>(param1: OptionSet): OptionSet;
    /**
     * @paramLabel _
     */
    intersection<OptionSet>(param1: OptionSet): OptionSet;
    /**
     * @paramLabel _
     */
    symmetricDifference<OptionSet>(param1: OptionSet): OptionSet;
    /**
     * @paramLabel _
     */
    contains<OptionSet = Self.Element>(param1: OptionSet): Swift.Bool;
    /**
     * @paramLabel _
     */
    insert<OptionSet = Self.Element>(param1: Self.Element): [Swift.Bool, Self.Element];
    /**
     * @paramLabel _
     */
    remove<OptionSet = Self.Element>(param1: Self.Element): Self.Element;
    /**
     * @paramLabel with
     */
    update<OptionSet = Self.Element>(_with: Self.Element): Self.Element;
    /**
     * Creates a new option set from the given raw value.
     */
    constructor<OptionSet, Self.RawValue>();
    /**
     * @paramLabel _
     */
    formUnion<OptionSet, Self.RawValue>(param1: OptionSet): void;
    /**
     * @paramLabel _
     */
    formIntersection<OptionSet, Self.RawValue>(param1: OptionSet): void;
    /**
     * @paramLabel _
     */
    formSymmetricDifference<OptionSet, Self.RawValue>(param1: OptionSet): void;
}