import * as R from 'R';
import * as Q from 'Q';
import * as P from 'P';
import * as Self from 'Self';
import * as Swift from 'Swift';
import * as S from 'S';
import * as Combine from 'Combine';

export interface Publisher<Self.Failure>{
    /**
     * @paramLabel subscriber
     */
    receive<Publisher, S>(subscriber: S): void;
    /**
     * @paramLabel _
     */
    multicast<Publisher, S>(param1: (param0: void)=> S): Combine.Publishers.Multicast<Publisher, S>;
    /**
     * @paramLabel subject
     */
    multicast<Publisher, S>(subject: S): Combine.Publishers.Multicast<Publisher, S>;
    /**
     * @paramLabel on
     * @paramLabel options
     */
    subscribe<Publisher, S>(on: S, options: S.SchedulerOptions): Combine.Publishers.SubscribeOn<Publisher, S>;
    /**
     * @paramLabel using
     * @paramLabel options
     */
    measureInterval<Publisher, S>(using: S, options: S.SchedulerOptions): Combine.Publishers.MeasureInterval<Publisher, S>;
    /**
     * Omits elements from the upstream publisher until a given closure returns false, before republishing all remaining elements.
     * @paramLabel while
     */
    drop<Publisher>(_while: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.DropWhile<Publisher>;
    /**
     * Omits elements from the upstream publisher until an error-throwing closure returns false, before republishing all remaining elements.
     * @paramLabel while
     */
    tryDrop<Publisher>(_while: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.TryDropWhile<Publisher>;
    /**
     * Republishes all elements that match a provided closure.
     * @paramLabel _
     */
    filter<Publisher>(param1: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.Filter<Publisher>;
    /**
     * Republishes all elements that match a provided error-throwing closure.
     * @paramLabel _
     */
    tryFilter<Publisher>(param1: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.TryFilter<Publisher>;
    /**
     * Raises a debugger signal when a provided closure needs to stop the process in the debugger.
     * @paramLabel receiveSubscription
     * @paramLabel receiveOutput
     * @paramLabel receiveCompletion
     */
    breakpoint<Publisher>(receiveSubscription: (param0: (Combine.Subscription))=> Swift.Bool, receiveOutput: (param0: (Self.Output))=> Swift.Bool, receiveCompletion: (param0: (Combine.Subscribers.Completion<Self.Failure>))=> Swift.Bool): Combine.Publishers.Breakpoint<Publisher>;
    /**
     * Raises a debugger signal upon receiving a failure.
     */
    breakpointOnError<Publisher>(): Combine.Publishers.Breakpoint<Publisher>;
    /**
     * Publishes a single Boolean value that indicates whether all received elements pass a given predicate.
     * @paramLabel _
     */
    allSatisfy<Publisher>(param1: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.AllSatisfy<Publisher>;
    /**
     * Publishes a single Boolean value that indicates whether all received elements pass a given error-throwing predicate.
     * @paramLabel _
     */
    tryAllSatisfy<Publisher>(param1: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.TryAllSatisfy<Publisher>;
    /**
     * Attaches a subscriber with closure-based behavior to a publisher that never fails.
     * @paramLabel receiveCompletion
     * @paramLabel receiveValue
     */
    sink<Publisher>(receiveCompletion: (param0: (Combine.Subscribers.Completion<Self.Failure>))=> void, receiveValue: (param0: (Self.Output))=> void): Combine.AnyCancellable;
    /**
     * Attaches a subscriber with closure-based behavior to a publisher that never fails.
     * @paramLabel receiveValue
     */
    sink<Publisher>(receiveValue: (param0: (Self.Output))=> void): Combine.AnyCancellable;
    /**
     * Publishes only elements that don’t match the previous element, as evaluated by a provided closure.
     */
    removeDuplicates<Publisher, Self.Output>(): Combine.Publishers.RemoveDuplicates<Publisher>;
    /**
     * Publishes only elements that don’t match the previous element, as evaluated by a provided closure.
     * @paramLabel by
     */
    removeDuplicates<Publisher>(by: (param0: [Self.Output, Self.Output])=> Swift.Bool): Combine.Publishers.RemoveDuplicates<Publisher>;
    /**
     * Publishes only elements that don’t match the previous element, as evaluated by a provided error-throwing closure.
     * @paramLabel by
     */
    tryRemoveDuplicates<Publisher>(by: (param0: [Self.Output, Self.Output])=> Swift.Bool): Combine.Publishers.TryRemoveDuplicates<Publisher>;
    /**
     * @paramLabel type
     * @paramLabel decoder
     */
    decode<Publisher, Item, Coder>(type: Item, decoder: Coder): Combine.Publishers.Decode<Publisher, Item, Coder>;
    /**
     * @paramLabel encoder
     */
    encode<Publisher, Coder, Self.Output>(encoder: Coder): Combine.Publishers.Encode<Publisher, Coder>;
    /**
     * Publishes a Boolean value upon receiving an element that satisfies the predicate closure.
     * @paramLabel _
     */
    contains<Publisher, Self.Output>(param1: Self.Output): Combine.Publishers.Contains<Publisher>;
    /**
     * @paramLabel _
     */
    combineLatest<Publisher, P>(param1: P): Combine.Publishers.CombineLatest<Publisher, P>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    combineLatest<Publisher, P, T>(param1: P, param2: (param0: [Self.Output, P.Output])=> T): Combine.Publishers.Map<Combine.Publishers.CombineLatest, T>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    combineLatest<Publisher, P, Q>(param1: P, param2: Q): Combine.Publishers.CombineLatest3<Publisher, P, Q>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    combineLatest<Publisher, P, Q, T>(param1: P, param2: Q, param3: (param0: [Self.Output, P.Output, Q.Output])=> T): Combine.Publishers.Map<Combine.Publishers.CombineLatest3, T>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    combineLatest<Publisher, P, Q, R>(param1: P, param2: Q, param3: R): Combine.Publishers.CombineLatest4<Publisher, P, Q, R>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    combineLatest<Publisher, P, Q, R, T>(param1: P, param2: Q, param3: R, param4: (param0: [Self.Output, P.Output, Q.Output, R.Output])=> T): Combine.Publishers.Map<Combine.Publishers.CombineLatest4, T>;
    /**
     * Republishes elements while a predicate closure indicates publishing should continue.
     * @paramLabel _
     */
    prefix<Publisher>(param1: Swift.Int): Combine.Publishers.Output<Publisher>;
    /**
     * Prints log messages for all publishing events.
     * @paramLabel _
     * @paramLabel to
     */
    print<Publisher>(param1: Swift.String, to: Swift.TextOutputStream): Combine.Publishers.Print<Publisher>;
    /**
     * Republishes elements while a predicate closure indicates publishing should continue.
     * @paramLabel while
     */
    prefix<Publisher>(_while: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.PrefixWhile<Publisher>;
    /**
     * Republishes elements while an error-throwing predicate closure indicates publishing should continue.
     * @paramLabel while
     */
    tryPrefix<Publisher>(_while: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.TryPrefixWhile<Publisher>;
    /**
     * @paramLabel to
     */
    setFailureType<Publisher, E>(to: E): Combine.Publishers.SetFailureType<Publisher, E>;
    /**
     * Publishes a Boolean value upon receiving an element that satisfies the predicate closure.
     * @paramLabel where
     */
    contains<Publisher>(where: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.ContainsWhere<Publisher>;
    /**
     * Publishes a Boolean value upon receiving an element that satisfies the throwing predicate closure.
     * @paramLabel where
     */
    tryContains<Publisher>(where: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.TryContainsWhere<Publisher>;
    /**
     * @paramLabel _
     */
    subscribe<Publisher, S>(param1: S): void;
    /**
     * Republishes elements received from a publisher, by assigning them to a property marked as a publisher.
     * @paramLabel to
     */
    assign<Publisher>(to: Combine.Published): void;
    /**
     * Creates a connectable wrapper around the publisher.
     */
    makeConnectable<Publisher>(): Combine.Publishers.MakeConnectable<Publisher>;
    /**
     * Collects up to the specified number of elements, and then emits a single array of the collection.
     */
    collect<Publisher>(): Combine.Publishers.Collect<Publisher>;
    /**
     * Collects up to the specified number of elements, and then emits a single array of the collection.
     * @paramLabel _
     */
    collect<Publisher>(param1: Swift.Int): Combine.Publishers.CollectByCount<Publisher>;
    /**
     * Collects up to the specified number of elements, and then emits a single array of the collection.
     * @paramLabel _
     * @paramLabel options
     */
    collect<Publisher, S>(param1: Combine.Publishers.TimeGroupingStrategy<S>, options: S.SchedulerOptions): Combine.Publishers.CollectByTime<Publisher, S>;
    /**
     * @paramLabel on
     * @paramLabel options
     */
    receive<Publisher, S>(on: S, options: S.SchedulerOptions): Combine.Publishers.ReceiveOn<Publisher, S>;
    /**
     * @paramLabel _
     */
    map<Publisher, T>(param1: Swift.KeyPath<Self.Output, T>): Combine.Publishers.MapKeyPath<Publisher, T>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    map<Publisher, T0, T1>(param1: Swift.KeyPath<Self.Output, T0>, param2: Swift.KeyPath<Self.Output, T1>): Combine.Publishers.MapKeyPath2<Publisher, T0, T1>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    map<Publisher, T0, T1, T2>(param1: Swift.KeyPath<Self.Output, T0>, param2: Swift.KeyPath<Self.Output, T1>, param3: Swift.KeyPath<Self.Output, T2>): Combine.Publishers.MapKeyPath3<Publisher, T0, T1, T2>;
    /**
     * The elements produced by the publisher, as a throwing asynchronous sequence.
     */
    values: Combine.AsyncPublisher<Publisher>
    /**
     * The elements produced by the publisher, as a throwing asynchronous sequence.
     */
    values: Combine.AsyncThrowingPublisher<Publisher>
    /**
     * Republishes elements while a predicate closure indicates publishing should continue.
     * @paramLabel untilOutputFrom
     */
    prefix<Publisher, P>(untilOutputFrom: P): Combine.Publishers.PrefixUntilOutput<Publisher, P>;
    /**
     * @paramLabel _
     */
    subscribe<Publisher, S>(param1: S): Combine.AnyCancellable;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    reduce<Publisher, T>(param1: T, param2: (param0: [T, Self.Output])=> T): Combine.Publishers.Reduce<Publisher, T>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    tryReduce<Publisher, T>(param1: T, param2: (param0: [T, Self.Output])=> T): Combine.Publishers.TryReduce<Publisher, T>;
    /**
     * @paramLabel _
     */
    compactMap<Publisher, T>(param1: (param0: (Self.Output))=> T): Combine.Publishers.CompactMap<Publisher, T>;
    /**
     * @paramLabel _
     */
    tryCompactMap<Publisher, T>(param1: (param0: (Self.Output))=> T): Combine.Publishers.TryCompactMap<Publisher, T>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     */
    merge<Publisher, P>(_with: P): Combine.Publishers.Merge<Publisher, P>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     * @paramLabel _
     */
    merge<Publisher, B, C>(_with: B, param2: C): Combine.Publishers.Merge3<Publisher, B, C>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     * @paramLabel _
     * @paramLabel _
     */
    merge<Publisher, B, C, D>(_with: B, param2: C, param3: D): Combine.Publishers.Merge4<Publisher, B, C, D>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    merge<Publisher, B, C, D, E>(_with: B, param2: C, param3: D, param4: E): Combine.Publishers.Merge5<Publisher, B, C, D, E>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    merge<Publisher, B, C, D, E, F>(_with: B, param2: C, param3: D, param4: E, param5: F): Combine.Publishers.Merge6<Publisher, B, C, D, E, F>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    merge<Publisher, B, C, D, E, F, G>(_with: B, param2: C, param3: D, param4: E, param5: F, param6: G): Combine.Publishers.Merge7<Publisher, B, C, D, E, F, G>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    merge<Publisher, B, C, D, E, F, G, H>(_with: B, param2: C, param3: D, param4: E, param5: F, param6: G, param7: H): Combine.Publishers.Merge8<Publisher, B, C, D, E, F, G, H>;
    /**
     * Combines elements from this publisher with those from another publisher of the same type, delivering an interleaved sequence of elements.
     * @paramLabel with
     */
    merge<Publisher>(_with: Publisher): Combine.Publishers.MergeMany<Publisher>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    scan<Publisher, T>(param1: T, param2: (param0: [T, Self.Output])=> T): Combine.Publishers.Scan<Publisher, T>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    tryScan<Publisher, T>(param1: T, param2: (param0: [T, Self.Output])=> T): Combine.Publishers.TryScan<Publisher, T>;
    /**
     * Publishes the number of elements received from the upstream publisher.
     */
    count<Publisher>(): Combine.Publishers.Count<Publisher>;
    /**
     * Publishes the last element of a stream that satisfies a predicate closure, after upstream finishes.
     * @paramLabel where
     */
    last<Publisher>(where: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.LastWhere<Publisher>;
    /**
     * Publishes the last element of a stream that satisfies an error-throwing predicate closure, after the stream finishes.
     * @paramLabel where
     */
    tryLast<Publisher>(where: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.TryLastWhere<Publisher>;
    /**
     * Ignores all upstream elements, but passes along the upstream publisher’s completion state (finished or failed).
     */
    ignoreOutput<Publisher>(): Combine.Publishers.IgnoreOutput<Publisher>;
    /**
     * Republishes elements received from a publisher, by assigning them to a property marked as a publisher.
     * @paramLabel to
     * @paramLabel on
     */
    assign<Publisher, Root>(to: Swift.ReferenceWritableKeyPath<Root, Self.Output>, on: Root): Combine.AnyCancellable;
    /**
     * Republishes elements sent by the most recently received publisher.
     */
    switchToLatest<Publisher, Self.Output>(): Combine.Publishers.SwitchToLatest<Self.Output, Publisher>;
    /**
     * Republishes elements sent by the most recently received publisher.
     */
    switchToLatest<Publisher, Self.Output>(): Combine.Publishers.SwitchToLatest<Self.Output, Combine.Publishers.SetFailureType>;
    /**
     * Republishes elements sent by the most recently received publisher.
     */
    switchToLatest<Publisher, Self.Output>(): Combine.Publishers.SwitchToLatest<Self.Output, Publisher>;
    /**
     * Republishes elements sent by the most recently received publisher.
     */
    switchToLatest<Publisher, Self.Output>(): Combine.Publishers.SwitchToLatest<Combine.Publishers.SetFailureType, Combine.Publishers.Map>;
    /**
     * Attempts to recreate a failed subscription with the upstream publisher up to the number of times you specify.
     * @paramLabel _
     */
    retry<Publisher>(param1: Swift.Int): Combine.Publishers.Retry<Publisher>;
    /**
     * @paramLabel _
     */
    mapError<Publisher, E>(param1: (param0: (Self.Failure))=> E): Combine.Publishers.MapError<Publisher, E>;
    /**
     * @paramLabel for
     * @paramLabel scheduler
     * @paramLabel latest
     */
    throttle<Publisher, S>(_for: S.SchedulerTimeType.Stride, scheduler: S, latest: Swift.Bool): Combine.Publishers.Throttle<Publisher, S>;
    /**
     * Shares the output of an upstream publisher with multiple subscribers.
     */
    share<Publisher>(): Combine.Publishers.Share<Publisher>;
    /**
     * Publishes the minimum value received from the upstream publisher, after it finishes.
     */
    min<Publisher, Self.Output>(): Combine.Publishers.Comparison<Publisher>;
    /**
     * Publishes the maximum value received from the upstream publisher, using the provided ordering closure.
     */
    max<Publisher, Self.Output>(): Combine.Publishers.Comparison<Publisher>;
    /**
     * Publishes the minimum value received from the upstream publisher, after it finishes.
     * @paramLabel by
     */
    min<Publisher>(by: (param0: [Self.Output, Self.Output])=> Swift.Bool): Combine.Publishers.Comparison<Publisher>;
    /**
     * Publishes the minimum value received from the upstream publisher, using the provided error-throwing closure to order the items.
     * @paramLabel by
     */
    tryMin<Publisher>(by: (param0: [Self.Output, Self.Output])=> Swift.Bool): Combine.Publishers.TryComparison<Publisher>;
    /**
     * Publishes the maximum value received from the upstream publisher, using the provided ordering closure.
     * @paramLabel by
     */
    max<Publisher>(by: (param0: [Self.Output, Self.Output])=> Swift.Bool): Combine.Publishers.Comparison<Publisher>;
    /**
     * Publishes the maximum value received from the upstream publisher, using the provided error-throwing closure to order the items.
     * @paramLabel by
     */
    tryMax<Publisher>(by: (param0: [Self.Output, Self.Output])=> Swift.Bool): Combine.Publishers.TryComparison<Publisher>;
    /**
     * @paramLabel with
     */
    replaceNil<Publisher, T>(_with: T): Combine.Publishers.Map<Publisher, T>;
    /**
     * Replaces any errors in the stream with the provided element.
     * @paramLabel with
     */
    replaceError<Publisher>(_with: Self.Output): Combine.Publishers.ReplaceError<Publisher>;
    /**
     * Replaces an empty stream with the provided element.
     * @paramLabel with
     */
    replaceEmpty<Publisher>(_with: Self.Output): Combine.Publishers.ReplaceEmpty<Publisher>;
    /**
     * Raises a fatal error when its upstream publisher fails, and otherwise republishes all received input.
     * @paramLabel _
     * @paramLabel file
     * @paramLabel line
     */
    assertNoFailure<Publisher>(param1: Swift.String, file: Swift.StaticString, line: Swift.UInt): Combine.Publishers.AssertNoFailure<Publisher>;
    /**
     * Omits elements from the upstream publisher until a given closure returns false, before republishing all remaining elements.
     * @paramLabel untilOutputFrom
     */
    drop<Publisher, P>(untilOutputFrom: P): Combine.Publishers.DropUntilOutput<Publisher, P>;
    /**
     * Performs the specified closures when publisher events occur.
     * @paramLabel receiveSubscription
     * @paramLabel receiveOutput
     * @paramLabel receiveCompletion
     * @paramLabel receiveCancel
     * @paramLabel receiveRequest
     */
    handleEvents<Publisher>(receiveSubscription: (param0: (Combine.Subscription))=> void, receiveOutput: (param0: (Self.Output))=> void, receiveCompletion: (param0: (Combine.Subscribers.Completion<Self.Failure>))=> void, receiveCancel: (param0: void)=> void, receiveRequest: (param0: (Combine.Subscribers.Demand))=> void): Combine.Publishers.HandleEvents<Publisher>;
    /**
     * Prefixes a publisher’s output with the specified values.
     * @paramLabel _
     */
    prepend<Publisher>(param1: Self.Output[]): Combine.Publishers.Concatenate<Combine.Publishers.Sequence, Publisher>;
    /**
     * Prefixes a publisher’s output with the specified values.
     * @paramLabel _
     */
    prepend<Publisher, S>(param1: S): Combine.Publishers.Concatenate<Combine.Publishers.Sequence, Publisher>;
    /**
     * Prefixes a publisher’s output with the specified values.
     * @paramLabel _
     */
    prepend<Publisher, P>(param1: P): Combine.Publishers.Concatenate<P, Publisher>;
    /**
     * Appends a publisher’s output with the specified elements.
     * @paramLabel _
     */
    append<Publisher>(param1: Self.Output[]): Combine.Publishers.Concatenate<Publisher, Combine.Publishers.Sequence>;
    /**
     * Appends a publisher’s output with the specified elements.
     * @paramLabel _
     */
    append<Publisher, S>(param1: S): Combine.Publishers.Concatenate<Publisher, Combine.Publishers.Sequence>;
    /**
     * Appends a publisher’s output with the specified elements.
     * @paramLabel _
     */
    append<Publisher, P>(param1: P): Combine.Publishers.Concatenate<Publisher, P>;
    /**
     * @paramLabel for
     * @paramLabel scheduler
     * @paramLabel options
     */
    debounce<Publisher, S>(_for: S.SchedulerTimeType.Stride, scheduler: S, options: S.SchedulerOptions): Combine.Publishers.Debounce<Publisher, S>;
    /**
     * Publishes the last element of a stream that satisfies a predicate closure, after upstream finishes.
     */
    last<Publisher>(): Combine.Publishers.Last<Publisher>;
    /**
     * @paramLabel _
     */
    map<Publisher, T>(param1: (param0: (Self.Output))=> T): Combine.Publishers.Map<Publisher, T>;
    /**
     * @paramLabel _
     */
    tryMap<Publisher, T>(param1: (param0: (Self.Output))=> T): Combine.Publishers.TryMap<Publisher, T>;
    /**
     * @paramLabel _
     * @paramLabel scheduler
     * @paramLabel options
     * @paramLabel customError
     */
    timeout<Publisher, S>(param1: S.SchedulerTimeType.Stride, scheduler: S, options: S.SchedulerOptions, customError: (param0: void)=> Self.Failure): Combine.Publishers.Timeout<Publisher, S>;
    /**
     * Buffers elements received from an upstream publisher.
     * @paramLabel size
     * @paramLabel prefetch
     * @paramLabel whenFull
     */
    buffer<Publisher>(size: Swift.Int, prefetch: Combine.Publishers.PrefetchStrategy, whenFull: Combine.Publishers.BufferingStrategy<Self.Failure>): Combine.Publishers.Buffer<Publisher>;
    /**
     * @paramLabel _
     */
    zip<Publisher, P>(param1: P): Combine.Publishers.Zip<Publisher, P>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    zip<Publisher, P, T>(param1: P, param2: (param0: [Self.Output, P.Output])=> T): Combine.Publishers.Map<Combine.Publishers.Zip, T>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    zip<Publisher, P, Q>(param1: P, param2: Q): Combine.Publishers.Zip3<Publisher, P, Q>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    zip<Publisher, P, Q, T>(param1: P, param2: Q, param3: (param0: [Self.Output, P.Output, Q.Output])=> T): Combine.Publishers.Map<Combine.Publishers.Zip3, T>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    zip<Publisher, P, Q, R>(param1: P, param2: Q, param3: R): Combine.Publishers.Zip4<Publisher, P, Q, R>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    zip<Publisher, P, Q, R, T>(param1: P, param2: Q, param3: R, param4: (param0: [Self.Output, P.Output, Q.Output, R.Output])=> T): Combine.Publishers.Map<Combine.Publishers.Zip4, T>;
    /**
     * Publishes a specific element, indicated by its index in the sequence of published elements.
     * @paramLabel at
     */
    output<Publisher>(at: Swift.Int): Combine.Publishers.Output<Publisher>;
    /**
     * Publishes a specific element, indicated by its index in the sequence of published elements.
     * @paramLabel in
     */
    output<Publisher, R>(_in: R): Combine.Publishers.Output<Publisher>;
    /**
     * @paramLabel _
     */
    catch<Publisher, P>(param1: (param0: (Self.Failure))=> P): Combine.Publishers.Catch<Publisher, P>;
    /**
     * @paramLabel _
     */
    tryCatch<Publisher, P>(param1: (param0: (Self.Failure))=> P): Combine.Publishers.TryCatch<Publisher, P>;
    /**
     * @paramLabel maxPublishers
     * @paramLabel _
     */
    flatMap<Publisher, T = P.Output, P>(maxPublishers: Combine.Subscribers.Demand, param2: (param0: (Self.Output))=> P): Combine.Publishers.FlatMap<P, Publisher>;
    /**
     * @paramLabel maxPublishers
     * @paramLabel _
     */
    flatMap<Publisher, P>(maxPublishers: Combine.Subscribers.Demand, param2: (param0: (Self.Output))=> P): Combine.Publishers.FlatMap<P, Combine.Publishers.SetFailureType>;
    /**
     * @paramLabel maxPublishers
     * @paramLabel _
     */
    flatMap<Publisher, P>(maxPublishers: Combine.Subscribers.Demand, param2: (param0: (Self.Output))=> P): Combine.Publishers.FlatMap<P, Publisher>;
    /**
     * @paramLabel maxPublishers
     * @paramLabel _
     */
    flatMap<Publisher, P>(maxPublishers: Combine.Subscribers.Demand, param2: (param0: (Self.Output))=> P): Combine.Publishers.FlatMap<Combine.Publishers.SetFailureType, Publisher>;
    /**
     * @paramLabel for
     * @paramLabel tolerance
     * @paramLabel scheduler
     * @paramLabel options
     */
    delay<Publisher, S>(_for: S.SchedulerTimeType.Stride, tolerance: S.SchedulerTimeType.Stride, scheduler: S, options: S.SchedulerOptions): Combine.Publishers.Delay<Publisher, S>;
    /**
     * Omits the specified number of elements before republishing subsequent elements.
     * @paramLabel _
     */
    dropFirst<Publisher>(param1: Swift.Int): Combine.Publishers.Drop<Publisher>;
    /**
     * Wraps this publisher with a type eraser.
     */
    eraseToAnyPublisher<Publisher>(): Combine.AnyPublisher<Self.Output, Self.Failure>;
    /**
     * Publishes the first element of a stream to satisfy a predicate closure, then finishes normally.
     */
    first<Publisher>(): Combine.Publishers.First<Publisher>;
    /**
     * Publishes the first element of a stream to satisfy a predicate closure, then finishes normally.
     * @paramLabel where
     */
    first<Publisher>(where: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.FirstWhere<Publisher>;
    /**
     * Publishes the first element of a stream to satisfy a throwing predicate closure, then finishes normally.
     * @paramLabel where
     */
    tryFirst<Publisher>(where: (param0: (Self.Output))=> Swift.Bool): Combine.Publishers.TryFirstWhere<Publisher>;
}