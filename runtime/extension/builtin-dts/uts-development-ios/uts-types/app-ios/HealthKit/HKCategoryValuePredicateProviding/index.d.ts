import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';

export interface HKCategoryValuePredicateProviding<HKCategoryValuePredicateProviding> extends RawRepresentable, Hashable, Equatable{
    /**
     * @paramLabel _
     * @paramLabel value
     */
    /**
     * @paramLabel equalTo
     */
}

export namespace HKCategoryValuePredicateProviding{
    export function predicateForSamples<HKCategoryValuePredicateProviding>(param1: Foundation.NSComparisonPredicate.Operator, value: HKCategoryValuePredicateProviding): Foundation.NSPredicate;
    export function predicateForSamples<HKCategoryValuePredicateProviding>(equalTo: Swift.Set<HKCategoryValuePredicateProviding>): Foundation.NSPredicate;
}