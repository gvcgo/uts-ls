import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A type-erasing subscriber.
 */
export class AnySubscriber<Input, Failure>{
    /**
     * A unique identifier for identifying publisher streams.
     */
    combineIdentifier: Combine.CombineIdentifier
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
    /**
     * A custom playground description for this instance.
     */
    playgroundDescription: any
    /**
     * Creates a type-erasing subscriber that executes the provided closures.
     * @paramLabel _
     */
    constructor<Input = S.Input, Failure = S.Failure, S>(param1: S);
    /**
     * Creates a type-erasing subscriber that executes the provided closures.
     * @paramLabel _
     */
    constructor<Input = S.Output, Failure = S.Failure, S>(param1: S);
    /**
     * Creates a type-erasing subscriber that executes the provided closures.
     * @paramLabel receiveSubscription
     * @paramLabel receiveValue
     * @paramLabel receiveCompletion
     */
    constructor<Input, Failure>(receiveSubscription: (param0: (Combine.Subscription))=> void, receiveValue: (param0: (Input))=> Combine.Subscribers.Demand, receiveCompletion: (param0: (Combine.Subscribers.Completion<Failure>))=> void);
    /**
     * Tells the subscriber that a publisher of void elements is ready to receive further requests.
     * @paramLabel subscription
     */
    receive<Input, Failure>(subscription: Combine.Subscription): void;
    /**
     * Tells the subscriber that a publisher of void elements is ready to receive further requests.
     * @paramLabel _
     */
    receive<Input, Failure>(param1: Input): Combine.Subscribers.Demand;
    /**
     * Tells the subscriber that a publisher of void elements is ready to receive further requests.
     * @paramLabel completion
     */
    receive<Input, Failure>(completion: Combine.Subscribers.Completion<Failure>): void;
}