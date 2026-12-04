import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterWindowCovering extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    upOrOpen(_with: Matter.MTRWindowCoveringClusterUpOrOpenParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    upOrOpen(_with: Matter.MTRWindowCoveringClusterUpOrOpenParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    upOrOpen(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    upOrOpen(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    downOrClose(_with: Matter.MTRWindowCoveringClusterDownOrCloseParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    downOrClose(_with: Matter.MTRWindowCoveringClusterDownOrCloseParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    downOrClose(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    downOrClose(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stopMotion(_with: Matter.MTRWindowCoveringClusterStopMotionParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stopMotion(_with: Matter.MTRWindowCoveringClusterStopMotionParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stopMotion(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    stopMotion(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    goToLiftValue(_with: Matter.MTRWindowCoveringClusterGoToLiftValueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    goToLiftValue(_with: Matter.MTRWindowCoveringClusterGoToLiftValueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    goToLiftPercentage(_with: Matter.MTRWindowCoveringClusterGoToLiftPercentageParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    goToLiftPercentage(_with: Matter.MTRWindowCoveringClusterGoToLiftPercentageParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    goToTiltValue(_with: Matter.MTRWindowCoveringClusterGoToTiltValueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    goToTiltValue(_with: Matter.MTRWindowCoveringClusterGoToTiltValueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    goToTiltPercentage(_with: Matter.MTRWindowCoveringClusterGoToTiltPercentageParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    goToTiltPercentage(_with: Matter.MTRWindowCoveringClusterGoToTiltPercentageParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeType(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePhysicalClosedLimitLift(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePhysicalClosedLimitTilt(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentPositionLift(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentPositionTilt(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfActuationsLift(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfActuationsTilt(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeConfigStatus(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentPositionLiftPercentage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentPositionTiltPercentage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOperationalStatus(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTargetPositionLiftPercent100ths(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTargetPositionTiltPercent100ths(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeEndProductType(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentPositionLiftPercent100ths(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentPositionTiltPercent100ths(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstalledOpenLimitLift(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstalledClosedLimitLift(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstalledOpenLimitTilt(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInstalledClosedLimitTilt(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeMode(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeMode(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeSafetyStatus(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeGeneratedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcceptedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttributeList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFeatureMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeClusterRevision(_with: Matter.MTRReadParams): ;
}