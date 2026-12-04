import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterTestCluster extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRBaseDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    test(_with: Matter.MTRTestClusterClusterTestParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    test(_with: Matter.MTRTestClusterClusterTestParams): void;
    /**
     * @paramLabel completionHandler
     */
    test(completionHandler: (param0: (Error))=> void): void;
    test(): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testNotHandled(_with: Matter.MTRTestClusterClusterTestNotHandledParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    testNotHandled(_with: Matter.MTRTestClusterClusterTestNotHandledParams): void;
    /**
     * @paramLabel completionHandler
     */
    testNotHandled(completionHandler: (param0: (Error))=> void): void;
    testNotHandled(): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testSpecific(_with: Matter.MTRTestClusterClusterTestSpecificParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestSpecificResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testSpecific(_with: Matter.MTRTestClusterClusterTestSpecificParams): Matter.MTRTestClusterClusterTestSpecificResponseParams;
    /**
     * @paramLabel completionHandler
     */
    testSpecific(completionHandler: (param0: [Matter.MTRTestClusterClusterTestSpecificResponseParams, Error])=> void): void;
    testSpecific(): Matter.MTRTestClusterClusterTestSpecificResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testUnknownCommand(_with: Matter.MTRTestClusterClusterTestUnknownCommandParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    testUnknownCommand(_with: Matter.MTRTestClusterClusterTestUnknownCommandParams): void;
    /**
     * @paramLabel completionHandler
     */
    testUnknownCommand(completionHandler: (param0: (Error))=> void): void;
    testUnknownCommand(): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testAddArguments(_with: Matter.MTRTestClusterClusterTestAddArgumentsParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestAddArgumentsResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testAddArguments(_with: Matter.MTRTestClusterClusterTestAddArgumentsParams): Matter.MTRTestClusterClusterTestAddArgumentsResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testSimpleArgumentRequest(_with: Matter.MTRTestClusterClusterTestSimpleArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestSimpleArgumentResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testSimpleArgumentRequest(_with: Matter.MTRTestClusterClusterTestSimpleArgumentRequestParams): Matter.MTRTestClusterClusterTestSimpleArgumentResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testStructArrayArgumentRequest(_with: Matter.MTRTestClusterClusterTestStructArrayArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestStructArrayArgumentResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testStructArrayArgumentRequest(_with: Matter.MTRTestClusterClusterTestStructArrayArgumentRequestParams): Matter.MTRTestClusterClusterTestStructArrayArgumentResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testStructArgumentRequest(_with: Matter.MTRTestClusterClusterTestStructArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterBooleanResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testStructArgumentRequest(_with: Matter.MTRTestClusterClusterTestStructArgumentRequestParams): Matter.MTRTestClusterClusterBooleanResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testNestedStructArgumentRequest(_with: Matter.MTRTestClusterClusterTestNestedStructArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterBooleanResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testNestedStructArgumentRequest(_with: Matter.MTRTestClusterClusterTestNestedStructArgumentRequestParams): Matter.MTRTestClusterClusterBooleanResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testListStructArgumentRequest(_with: Matter.MTRTestClusterClusterTestListStructArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterBooleanResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testListStructArgumentRequest(_with: Matter.MTRTestClusterClusterTestListStructArgumentRequestParams): Matter.MTRTestClusterClusterBooleanResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testListInt8UArgumentRequest(_with: Matter.MTRTestClusterClusterTestListInt8UArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterBooleanResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testListInt8UArgumentRequest(_with: Matter.MTRTestClusterClusterTestListInt8UArgumentRequestParams): Matter.MTRTestClusterClusterBooleanResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testNestedStructListArgumentRequest(_with: Matter.MTRTestClusterClusterTestNestedStructListArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterBooleanResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testNestedStructListArgumentRequest(_with: Matter.MTRTestClusterClusterTestNestedStructListArgumentRequestParams): Matter.MTRTestClusterClusterBooleanResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testListNestedStructListArgumentRequest(_with: Matter.MTRTestClusterClusterTestListNestedStructListArgumentRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterBooleanResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testListNestedStructListArgumentRequest(_with: Matter.MTRTestClusterClusterTestListNestedStructListArgumentRequestParams): Matter.MTRTestClusterClusterBooleanResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testListInt8UReverseRequest(_with: Matter.MTRTestClusterClusterTestListInt8UReverseRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestListInt8UReverseResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testListInt8UReverseRequest(_with: Matter.MTRTestClusterClusterTestListInt8UReverseRequestParams): Matter.MTRTestClusterClusterTestListInt8UReverseResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testEnumsRequest(_with: Matter.MTRTestClusterClusterTestEnumsRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestEnumsResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testEnumsRequest(_with: Matter.MTRTestClusterClusterTestEnumsRequestParams): Matter.MTRTestClusterClusterTestEnumsResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testNullableOptionalRequest(_with: Matter.MTRTestClusterClusterTestNullableOptionalRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestNullableOptionalResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testNullableOptionalRequest(_with: Matter.MTRTestClusterClusterTestNullableOptionalRequestParams): Matter.MTRTestClusterClusterTestNullableOptionalResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testComplexNullableOptionalRequest(_with: Matter.MTRTestClusterClusterTestComplexNullableOptionalRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestComplexNullableOptionalResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testComplexNullableOptionalRequest(_with: Matter.MTRTestClusterClusterTestComplexNullableOptionalRequestParams): Matter.MTRTestClusterClusterTestComplexNullableOptionalResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    simpleStructEchoRequest(_with: Matter.MTRTestClusterClusterSimpleStructEchoRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterSimpleStructResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    simpleStructEchoRequest(_with: Matter.MTRTestClusterClusterSimpleStructEchoRequestParams): Matter.MTRTestClusterClusterSimpleStructResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    timedInvokeRequest(_with: Matter.MTRTestClusterClusterTimedInvokeRequestParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    timedInvokeRequest(_with: Matter.MTRTestClusterClusterTimedInvokeRequestParams): void;
    /**
     * @paramLabel completionHandler
     */
    timedInvokeRequest(completionHandler: (param0: (Error))=> void): void;
    timedInvokeRequest(): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testSimpleOptionalArgumentRequest(_with: Matter.MTRTestClusterClusterTestSimpleOptionalArgumentRequestParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    testSimpleOptionalArgumentRequest(_with: Matter.MTRTestClusterClusterTestSimpleOptionalArgumentRequestParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testEmitTestEventRequest(_with: Matter.MTRTestClusterClusterTestEmitTestEventRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestEmitTestEventResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testEmitTestEventRequest(_with: Matter.MTRTestClusterClusterTestEmitTestEventRequestParams): Matter.MTRTestClusterClusterTestEmitTestEventResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testEmitTestFabricScopedEventRequest(_with: Matter.MTRTestClusterClusterTestEmitTestFabricScopedEventRequestParams, completionHandler: (param0: [Matter.MTRTestClusterClusterTestEmitTestFabricScopedEventResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    testEmitTestFabricScopedEventRequest(_with: Matter.MTRTestClusterClusterTestEmitTestFabricScopedEventRequestParams): Matter.MTRTestClusterClusterTestEmitTestFabricScopedEventResponseParams;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBoolean(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBoolean(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeBoolean(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeBoolean(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBoolean(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBitmap8(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBitmap8(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeBitmap8(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeBitmap8(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeBitmap8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeBitmap8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBitmap8(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBitmap8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBitmap8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBitmap16(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBitmap16(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeBitmap16(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeBitmap16(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeBitmap16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeBitmap16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBitmap16(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBitmap16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBitmap16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBitmap32(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBitmap32(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeBitmap32(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeBitmap32(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeBitmap32(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeBitmap32(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBitmap32(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBitmap32(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBitmap32(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBitmap64(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBitmap64(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeBitmap64(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeBitmap64(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeBitmap64(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeBitmap64(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBitmap64(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBitmap64(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBitmap64(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt8u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt8u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt8u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt8u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt8u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt16u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt16u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt16u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt16u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt16u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt24u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt24u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt24u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt24u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt24u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt24u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt24u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt24u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt24u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt32u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt32u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt32u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt32u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt32u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt32u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt32u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt32u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt32u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt40u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt40u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt40u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt40u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt40u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt40u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt40u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt40u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt40u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt48u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt48u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt48u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt48u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt48u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt48u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt48u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt48u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt48u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt56u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt56u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt56u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt56u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt56u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt56u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt56u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt56u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt56u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt64u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt64u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt64u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt64u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt64u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt64u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt64u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt64u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt64u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt8s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt8s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt8s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt8s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt8s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt16s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt16s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt16s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt16s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt16s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt24s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt24s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt24s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt24s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt24s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt24s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt24s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt24s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt24s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt32s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt32s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt32s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt32s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt32s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt32s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt32s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt32s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt32s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt40s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt40s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt40s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt40s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt40s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt40s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt40s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt40s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt40s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt48s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt48s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt48s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt48s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt48s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt48s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt48s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt48s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt48s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt56s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt56s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt56s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt56s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt56s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt56s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt56s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt56s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt56s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeInt64s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeInt64s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeInt64s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeInt64s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeInt64s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeInt64s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeInt64s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeInt64s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeInt64s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEnum8(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEnum8(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEnum8(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEnum8(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEnum8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEnum8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEnum8(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEnum8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEnum8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEnum16(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEnum16(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEnum16(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEnum16(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEnum16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEnum16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEnum16(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEnum16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEnum16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeFloatSingle(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeFloatSingle(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeFloatSingle(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeFloatSingle(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeFloatSingle(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeFloatSingle(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeFloatSingle(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeFloatSingle(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeFloatSingle(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeFloatDouble(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeFloatDouble(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeFloatDouble(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeFloatDouble(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeFloatDouble(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeFloatDouble(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeFloatDouble(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeFloatDouble(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeFloatDouble(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeOctetString(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    readAttributeOctetString(): Foundation.Data;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeOctetString(withValue: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeOctetString(withValue: Foundation.Data): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeOctetString(withValue: Foundation.Data, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeOctetString(withValue: Foundation.Data, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeOctetString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.Data;
    /**
     * @paramLabel completionHandler
     */
    readAttributeListInt8u(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeListInt8u(): any[];
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeListInt8u(withValue: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeListInt8u(withValue: any[]): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeListInt8u(withValue: any[], params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeListInt8u(withValue: any[], params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeListInt8u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeListInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeListInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeListOctetString(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeListOctetString(): any[];
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeListOctetString(withValue: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeListOctetString(withValue: any[]): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeListOctetString(withValue: any[], params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeListOctetString(withValue: any[], params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeListOctetString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeListOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeListOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeListStructOctetString(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeListStructOctetString(): any[];
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeListStructOctetString(withValue: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeListStructOctetString(withValue: any[]): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeListStructOctetString(withValue: any[], params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeListStructOctetString(withValue: any[], params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeListStructOctetString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeListStructOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeListStructOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeLongOctetString(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    readAttributeLongOctetString(): Foundation.Data;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeLongOctetString(withValue: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeLongOctetString(withValue: Foundation.Data): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeLongOctetString(withValue: Foundation.Data, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeLongOctetString(withValue: Foundation.Data, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeLongOctetString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeLongOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeLongOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.Data;
    /**
     * @paramLabel completionHandler
     */
    readAttributeCharString(completionHandler: (param0: [Swift.String, Error])=> void): void;
    readAttributeCharString(): Swift.String;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeCharString(withValue: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeCharString(withValue: Swift.String): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeCharString(withValue: Swift.String, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeCharString(withValue: Swift.String, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeCharString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeCharString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeCharString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Swift.String;
    /**
     * @paramLabel completionHandler
     */
    readAttributeLongCharString(completionHandler: (param0: [Swift.String, Error])=> void): void;
    readAttributeLongCharString(): Swift.String;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeLongCharString(withValue: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeLongCharString(withValue: Swift.String): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeLongCharString(withValue: Swift.String, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeLongCharString(withValue: Swift.String, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeLongCharString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeLongCharString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeLongCharString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Swift.String;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEpochUs(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEpochUs(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEpochUs(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEpochUs(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEpochUs(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEpochUs(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEpochUs(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEpochUs(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEpochUs(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEpochS(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEpochS(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEpochS(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEpochS(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEpochS(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEpochS(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEpochS(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEpochS(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEpochS(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeVendorId(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeVendorId(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeVendorId(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeVendorId(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeVendorId(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeVendorId(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeVendorId(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeVendorId(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeVendorId(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeListNullablesAndOptionalsStruct(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeListNullablesAndOptionalsStruct(): any[];
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeListNullablesAndOptionalsStruct(withValue: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeListNullablesAndOptionalsStruct(withValue: any[]): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeListNullablesAndOptionalsStruct(withValue: any[], params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeListNullablesAndOptionalsStruct(withValue: any[], params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeListNullablesAndOptionalsStruct(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeListNullablesAndOptionalsStruct(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeListNullablesAndOptionalsStruct(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeEnumAttr(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEnumAttr(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEnumAttr(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEnumAttr(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEnumAttr(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEnumAttr(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEnumAttr(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEnumAttr(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEnumAttr(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeStructAttr(completionHandler: (param0: [Matter.MTRTestClusterClusterSimpleStruct, Error])=> void): void;
    readAttributeStructAttr(): Matter.MTRTestClusterClusterSimpleStruct;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeStructAttr(withValue: Matter.MTRTestClusterClusterSimpleStruct, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeStructAttr(withValue: Matter.MTRTestClusterClusterSimpleStruct): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeStructAttr(withValue: Matter.MTRTestClusterClusterSimpleStruct, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeStructAttr(withValue: Matter.MTRTestClusterClusterSimpleStruct, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeStructAttr(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Matter.MTRTestClusterClusterSimpleStruct, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeStructAttr(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Matter.MTRTestClusterClusterSimpleStruct, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeStructAttr(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Matter.MTRTestClusterClusterSimpleStruct;
    /**
     * @paramLabel completionHandler
     */
    readAttributeRangeRestrictedInt8u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeRangeRestrictedInt8u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt8u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeRangeRestrictedInt8u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeRangeRestrictedInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeRangeRestrictedInt8u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeRangeRestrictedInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeRangeRestrictedInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeRangeRestrictedInt8s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeRangeRestrictedInt8s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt8s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeRangeRestrictedInt8s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeRangeRestrictedInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeRangeRestrictedInt8s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeRangeRestrictedInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeRangeRestrictedInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeRangeRestrictedInt16u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeRangeRestrictedInt16u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt16u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeRangeRestrictedInt16u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeRangeRestrictedInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeRangeRestrictedInt16u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeRangeRestrictedInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeRangeRestrictedInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeRangeRestrictedInt16s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeRangeRestrictedInt16s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt16s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeRangeRestrictedInt16s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeRangeRestrictedInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeRangeRestrictedInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeRangeRestrictedInt16s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeRangeRestrictedInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeRangeRestrictedInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeListLongOctetString(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeListLongOctetString(): any[];
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeListLongOctetString(withValue: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeListLongOctetString(withValue: any[]): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeListLongOctetString(withValue: any[], params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeListLongOctetString(withValue: any[], params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeListLongOctetString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeListLongOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeListLongOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    readAttributeListFabricScoped(_with: Matter.MTRReadParams, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel with
     */
    readAttributeListFabricScoped(_with: Matter.MTRReadParams): any[];
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeListFabricScoped(withValue: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeListFabricScoped(withValue: any[]): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeListFabricScoped(withValue: any[], params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeListFabricScoped(withValue: any[], params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeListFabricScoped(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeListFabricScoped(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeListFabricScoped(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeTimedWriteBoolean(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeTimedWriteBoolean(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeTimedWriteBoolean(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeTimedWriteBoolean(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeTimedWriteBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeTimedWriteBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeTimedWriteBoolean(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeTimedWriteBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeTimedWriteBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeGeneralErrorBoolean(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeGeneralErrorBoolean(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeGeneralErrorBoolean(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeGeneralErrorBoolean(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeGeneralErrorBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeGeneralErrorBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeGeneralErrorBoolean(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeGeneralErrorBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeGeneralErrorBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeClusterErrorBoolean(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeClusterErrorBoolean(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeClusterErrorBoolean(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeClusterErrorBoolean(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeClusterErrorBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeClusterErrorBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeClusterErrorBoolean(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeClusterErrorBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeClusterErrorBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeUnsupported(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeUnsupported(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeUnsupported(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeUnsupported(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeUnsupported(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeUnsupported(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeUnsupported(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeUnsupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeUnsupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableBoolean(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableBoolean(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableBoolean(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableBoolean(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableBoolean(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableBoolean(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableBoolean(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableBitmap8(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableBitmap8(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap8(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableBitmap8(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableBitmap8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableBitmap8(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableBitmap8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableBitmap8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableBitmap16(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableBitmap16(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap16(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableBitmap16(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableBitmap16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableBitmap16(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableBitmap16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableBitmap16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableBitmap32(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableBitmap32(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap32(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableBitmap32(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap32(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableBitmap32(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableBitmap32(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableBitmap32(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableBitmap32(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableBitmap64(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableBitmap64(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap64(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableBitmap64(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableBitmap64(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableBitmap64(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableBitmap64(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableBitmap64(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableBitmap64(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt8u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt8u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt8u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt8u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt8u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt16u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt16u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt16u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt16u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt16u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt24u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt24u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt24u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt24u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt24u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt24u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt24u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt24u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt24u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt32u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt32u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt32u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt32u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt32u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt32u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt32u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt32u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt32u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt40u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt40u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt40u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt40u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt40u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt40u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt40u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt40u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt40u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt48u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt48u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt48u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt48u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt48u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt48u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt48u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt48u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt48u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt56u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt56u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt56u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt56u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt56u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt56u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt56u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt56u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt56u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt64u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt64u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt64u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt64u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt64u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt64u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt64u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt64u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt64u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt8s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt8s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt8s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt8s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt8s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt16s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt16s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt16s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt16s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt16s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt24s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt24s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt24s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt24s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt24s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt24s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt24s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt24s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt24s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt32s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt32s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt32s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt32s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt32s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt32s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt32s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt32s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt32s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt40s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt40s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt40s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt40s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt40s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt40s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt40s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt40s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt40s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt48s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt48s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt48s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt48s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt48s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt48s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt48s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt48s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt48s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt56s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt56s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt56s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt56s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt56s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt56s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt56s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt56s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt56s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableInt64s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableInt64s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt64s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableInt64s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableInt64s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableInt64s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableInt64s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableInt64s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableInt64s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableEnum8(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableEnum8(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableEnum8(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableEnum8(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableEnum8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableEnum8(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableEnum8(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableEnum8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableEnum8(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableEnum16(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableEnum16(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableEnum16(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableEnum16(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableEnum16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableEnum16(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableEnum16(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableEnum16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableEnum16(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableFloatSingle(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableFloatSingle(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableFloatSingle(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableFloatSingle(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableFloatSingle(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableFloatSingle(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableFloatSingle(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableFloatSingle(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableFloatSingle(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableFloatDouble(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableFloatDouble(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableFloatDouble(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableFloatDouble(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableFloatDouble(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableFloatDouble(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableFloatDouble(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableFloatDouble(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableFloatDouble(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableOctetString(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    readAttributeNullableOctetString(): Foundation.Data;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableOctetString(withValue: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableOctetString(withValue: Foundation.Data): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableOctetString(withValue: Foundation.Data, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableOctetString(withValue: Foundation.Data, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableOctetString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableOctetString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.Data;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableCharString(completionHandler: (param0: [Swift.String, Error])=> void): void;
    readAttributeNullableCharString(): Swift.String;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableCharString(withValue: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableCharString(withValue: Swift.String): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableCharString(withValue: Swift.String, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableCharString(withValue: Swift.String, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableCharString(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableCharString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableCharString(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Swift.String;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableEnumAttr(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableEnumAttr(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableEnumAttr(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableEnumAttr(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableEnumAttr(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableEnumAttr(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableEnumAttr(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableEnumAttr(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableEnumAttr(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableStruct(completionHandler: (param0: [Matter.MTRTestClusterClusterSimpleStruct, Error])=> void): void;
    readAttributeNullableStruct(): Matter.MTRTestClusterClusterSimpleStruct;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableStruct(withValue: Matter.MTRTestClusterClusterSimpleStruct, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableStruct(withValue: Matter.MTRTestClusterClusterSimpleStruct): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableStruct(withValue: Matter.MTRTestClusterClusterSimpleStruct, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableStruct(withValue: Matter.MTRTestClusterClusterSimpleStruct, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableStruct(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Matter.MTRTestClusterClusterSimpleStruct, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableStruct(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Matter.MTRTestClusterClusterSimpleStruct, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableStruct(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Matter.MTRTestClusterClusterSimpleStruct;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableRangeRestrictedInt8u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableRangeRestrictedInt8u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt8u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableRangeRestrictedInt8u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableRangeRestrictedInt8u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableRangeRestrictedInt8u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableRangeRestrictedInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableRangeRestrictedInt8u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableRangeRestrictedInt8s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableRangeRestrictedInt8s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt8s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableRangeRestrictedInt8s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableRangeRestrictedInt8s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableRangeRestrictedInt8s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableRangeRestrictedInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableRangeRestrictedInt8s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableRangeRestrictedInt16u(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableRangeRestrictedInt16u(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt16u(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableRangeRestrictedInt16u(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableRangeRestrictedInt16u(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableRangeRestrictedInt16u(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableRangeRestrictedInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableRangeRestrictedInt16u(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNullableRangeRestrictedInt16s(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNullableRangeRestrictedInt16s(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt16s(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeNullableRangeRestrictedInt16s(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeNullableRangeRestrictedInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeNullableRangeRestrictedInt16s(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNullableRangeRestrictedInt16s(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNullableRangeRestrictedInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNullableRangeRestrictedInt16s(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeGeneratedCommandList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeGeneratedCommandList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeGeneratedCommandList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeGeneratedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeGeneratedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeAcceptedCommandList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeAcceptedCommandList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeAcceptedCommandList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeAcceptedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeAcceptedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeAttributeList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeAttributeList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeAttributeList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeAttributeList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeAttributeList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeFeatureMap(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeFeatureMap(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeFeatureMap(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeFeatureMap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeFeatureMap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeClusterRevision(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeClusterRevision(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeClusterRevision(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeClusterRevision(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeClusterRevision(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
}