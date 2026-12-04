import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export interface RangeCheckingResolver<RangeCheckingResolver> extends Resolver, Sendable, Hashable, Equatable{
    /**
     * @paramLabel value
     * @paramLabel context
     */
    checkParameterRangeContains<RangeCheckingResolver, Value = Self.Output.ValueType, Self.Output>(value: Value, context: AppIntents.IntentParameterContext<Self.Output>): void;
}