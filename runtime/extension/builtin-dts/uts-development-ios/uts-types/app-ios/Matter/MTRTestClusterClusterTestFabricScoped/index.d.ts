import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRTestClusterClusterTestFabricScoped extends ObjectiveC.NSObject{
    fabricSensitiveInt8u: Foundation.NSNumber
    optionalFabricSensitiveInt8u: Foundation.NSNumber
    nullableFabricSensitiveInt8u: Foundation.NSNumber
    nullableOptionalFabricSensitiveInt8u: Foundation.NSNumber
    fabricSensitiveCharString: Swift.String
    fabricSensitiveStruct: Matter.MTRTestClusterClusterSimpleStruct
    fabricSensitiveInt8uList: any[]
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}