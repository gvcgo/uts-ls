import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRTestClusterClusterTestComplexNullableOptionalRequestParams extends ObjectiveC.NSObject{
    nullableInt: Foundation.NSNumber
    optionalInt: Foundation.NSNumber
    nullableOptionalInt: Foundation.NSNumber
    nullableString: Swift.String
    optionalString: Swift.String
    nullableOptionalString: Swift.String
    nullableStruct: Matter.MTRTestClusterClusterSimpleStruct
    optionalStruct: Matter.MTRTestClusterClusterSimpleStruct
    nullableOptionalStruct: Matter.MTRTestClusterClusterSimpleStruct
    nullableList: any[]
    optionalList: any[]
    nullableOptionalList: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}