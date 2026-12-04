import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A publisher that emits an output to each subscriber just once, and then finishes.
 */
export class Just<Output>{
    /**
     * The one element that the publisher emits.
     */
    output: Output
    /**
     * Initializes a publisher that emits the specified output just once.
     * @paramLabel _
     */
    constructor<Output>(param1: Output);
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, S>(subscriber: S): void;
    /**
     * Publishes the minimum value received from the upstream publisher, after it finishes.
     */
    min<Output>(): Combine.Just<Output>;
    /**
     * Publishes the maximum value received from the upstream publisher, after it finishes.
     */
    max<Output>(): Combine.Just<Output>;
    /**
     * Publishes a Boolean value upon receiving an element equal to the argument.
     * @paramLabel _
     */
    contains<Output>(param1: Output): Combine.Just<Swift.Bool>;
    /**
     * Publishes only elements that don’t match the previous element.
     */
    removeDuplicates<Output>(): Combine.Just<Output>;
    /**
     * @paramLabel _
     */
    allSatisfy<Output>(param1: (param0: (Output))=> Swift.Bool): Combine.Just<Swift.Bool>;
    /**
     * @paramLabel _
     */
    tryAllSatisfy<Output>(param1: (param0: (Output))=> Swift.Bool): Swift.Result;
    /**
     * Collects up to the specified number of elements, and then emits a single array of the collection.
     */
    collect<Output>(): Combine.Just;
    /**
     * @paramLabel _
     */
    compactMap<Output, T>(param1: (param0: (Output))=> T): Swift.Optional;
    /**
     * Publishes the minimum value received from the upstream publisher, after it finishes.
     * @paramLabel by
     */
    min<Output>(by: (param0: [Output, Output])=> Swift.Bool): Combine.Just<Output>;
    /**
     * Publishes the maximum value received from the upstream publisher, after it finishes.
     * @paramLabel by
     */
    max<Output>(by: (param0: [Output, Output])=> Swift.Bool): Combine.Just<Output>;
    /**
     * @paramLabel _
     */
    prepend<Output>(param1: Output[]): Combine.Publishers.Sequence<Swift.Never>;
    /**
     * @paramLabel _
     */
    prepend<Output = S.Element, S>(param1: S): Combine.Publishers.Sequence<Swift.Never>;
    /**
     * @paramLabel _
     */
    append<Output>(param1: Output[]): Combine.Publishers.Sequence<Swift.Never>;
    /**
     * @paramLabel _
     */
    append<Output = S.Element, S>(param1: S): Combine.Publishers.Sequence<Swift.Never>;
    /**
     * Publishes a Boolean value upon receiving an element equal to the argument.
     * @paramLabel where
     */
    contains<Output>(where: (param0: (Output))=> Swift.Bool): Combine.Just<Swift.Bool>;
    /**
     * @paramLabel where
     */
    tryContains<Output>(where: (param0: (Output))=> Swift.Bool): Swift.Result;
    count<Output>(): Combine.Just<Swift.Int>;
    /**
     * @paramLabel _
     */
    dropFirst<Output>(param1: Swift.Int): Swift.Optional;
    /**
     * @paramLabel while
     */
    drop<Output>(_while: (param0: (Output))=> Swift.Bool): Swift.Optional;
    first<Output>(): Combine.Just<Output>;
    /**
     * @paramLabel where
     */
    first<Output>(where: (param0: (Output))=> Swift.Bool): Swift.Optional;
    last<Output>(): Combine.Just<Output>;
    /**
     * @paramLabel where
     */
    last<Output>(where: (param0: (Output))=> Swift.Bool): Swift.Optional;
    /**
     * @paramLabel _
     */
    filter<Output>(param1: (param0: (Output))=> Swift.Bool): Swift.Optional;
    ignoreOutput<Output>(): Combine.Empty<Output, Swift.Never>;
    /**
     * @paramLabel _
     */
    map<Output, T>(param1: (param0: (Output))=> T): Combine.Just<T>;
    /**
     * @paramLabel _
     */
    tryMap<Output, T>(param1: (param0: (Output))=> T): Swift.Result;
    /**
     * @paramLabel _
     */
    mapError<Output, E>(param1: (param0: (Swift.Never))=> E): Swift.Result;
    /**
     * @paramLabel at
     */
    output<Output>(at: Swift.Int): Swift.Optional;
    /**
     * @paramLabel in
     */
    output<Output, R>(_in: R): Swift.Optional;
    /**
     * @paramLabel _
     */
    prefix<Output>(param1: Swift.Int): Swift.Optional;
    /**
     * @paramLabel while
     */
    prefix<Output>(_while: (param0: (Output))=> Swift.Bool): Swift.Optional;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    reduce<Output, T>(param1: T, param2: (param0: [T, Output])=> T): Swift.Result;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    tryReduce<Output, T>(param1: T, param2: (param0: [T, Output])=> T): Swift.Result;
    /**
     * Publishes only elements that don’t match the previous element.
     * @paramLabel by
     */
    removeDuplicates<Output>(by: (param0: [Output, Output])=> Swift.Bool): Combine.Just<Output>;
    /**
     * @paramLabel by
     */
    tryRemoveDuplicates<Output>(by: (param0: [Output, Output])=> Swift.Bool): Swift.Result;
    /**
     * @paramLabel with
     */
    replaceError<Output>(_with: Output): Combine.Just<Output>;
    /**
     * @paramLabel with
     */
    replaceEmpty<Output>(_with: Output): Combine.Just<Output>;
    /**
     * @paramLabel _
     */
    retry<Output>(param1: Swift.Int): Combine.Just<Output>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    scan<Output, T>(param1: T, param2: (param0: [T, Output])=> T): Swift.Result;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    tryScan<Output, T>(param1: T, param2: (param0: [T, Output])=> T): Swift.Result;
    /**
     * @paramLabel to
     */
    setFailureType<Output, E>(to: E): Swift.Result;
}