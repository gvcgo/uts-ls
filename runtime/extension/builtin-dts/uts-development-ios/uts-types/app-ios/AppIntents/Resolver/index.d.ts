import * as AppIntents from 'AppIntents';
import * as Self from 'Self';

export interface Resolver<Resolver, Self.Input, Self.Output> extends Sendable, Hashable, Equatable{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve<Resolver>(from: Self.Input, context: AppIntents.IntentParameterContext<Self.Output>): Self.Output;
}