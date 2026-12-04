import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterColorControl extends Matter.MTRCluster{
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
    moveToHue(_with: Matter.MTRColorControlClusterMoveToHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveToHue(_with: Matter.MTRColorControlClusterMoveToHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveHue(_with: Matter.MTRColorControlClusterMoveHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveHue(_with: Matter.MTRColorControlClusterMoveHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stepHue(_with: Matter.MTRColorControlClusterStepHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stepHue(_with: Matter.MTRColorControlClusterStepHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveToSaturation(_with: Matter.MTRColorControlClusterMoveToSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveToSaturation(_with: Matter.MTRColorControlClusterMoveToSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveSaturation(_with: Matter.MTRColorControlClusterMoveSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveSaturation(_with: Matter.MTRColorControlClusterMoveSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stepSaturation(_with: Matter.MTRColorControlClusterStepSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stepSaturation(_with: Matter.MTRColorControlClusterStepSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveToHueAndSaturation(_with: Matter.MTRColorControlClusterMoveToHueAndSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveToHueAndSaturation(_with: Matter.MTRColorControlClusterMoveToHueAndSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveToColor(_with: Matter.MTRColorControlClusterMoveToColorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveToColor(_with: Matter.MTRColorControlClusterMoveToColorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveColor(_with: Matter.MTRColorControlClusterMoveColorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveColor(_with: Matter.MTRColorControlClusterMoveColorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stepColor(_with: Matter.MTRColorControlClusterStepColorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stepColor(_with: Matter.MTRColorControlClusterStepColorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveToColorTemperature(_with: Matter.MTRColorControlClusterMoveToColorTemperatureParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveToColorTemperature(_with: Matter.MTRColorControlClusterMoveToColorTemperatureParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    enhancedMoveToHue(_with: Matter.MTRColorControlClusterEnhancedMoveToHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    enhancedMoveToHue(_with: Matter.MTRColorControlClusterEnhancedMoveToHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    enhancedMoveHue(_with: Matter.MTRColorControlClusterEnhancedMoveHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    enhancedMoveHue(_with: Matter.MTRColorControlClusterEnhancedMoveHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    enhancedStepHue(_with: Matter.MTRColorControlClusterEnhancedStepHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    enhancedStepHue(_with: Matter.MTRColorControlClusterEnhancedStepHueParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    enhancedMoveToHueAndSaturation(_with: Matter.MTRColorControlClusterEnhancedMoveToHueAndSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    enhancedMoveToHueAndSaturation(_with: Matter.MTRColorControlClusterEnhancedMoveToHueAndSaturationParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    colorLoopSet(_with: Matter.MTRColorControlClusterColorLoopSetParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    colorLoopSet(_with: Matter.MTRColorControlClusterColorLoopSetParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stopMoveStep(_with: Matter.MTRColorControlClusterStopMoveStepParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stopMoveStep(_with: Matter.MTRColorControlClusterStopMoveStepParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    moveColorTemperature(_with: Matter.MTRColorControlClusterMoveColorTemperatureParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    moveColorTemperature(_with: Matter.MTRColorControlClusterMoveColorTemperatureParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stepColorTemperature(_with: Matter.MTRColorControlClusterStepColorTemperatureParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stepColorTemperature(_with: Matter.MTRColorControlClusterStepColorTemperatureParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeCurrentHue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentSaturation(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRemainingTime(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentX(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentY(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDriftCompensation(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCompensationText(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorTemperatureMireds(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOptions(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeOptions(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeOptions(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfPrimaries(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary1X(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary1Y(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary1Intensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary2X(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary2Y(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary2Intensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary3X(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary3Y(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary3Intensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary4X(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary4Y(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary4Intensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary5X(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary5Y(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary5Intensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary6X(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary6Y(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePrimary6Intensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWhitePointX(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeWhitePointX(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeWhitePointX(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeWhitePointY(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeWhitePointY(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeWhitePointY(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointRX(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointRX(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointRX(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointRY(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointRY(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointRY(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointRIntensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointRIntensity(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointRIntensity(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointGX(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointGX(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointGX(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointGY(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointGY(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointGY(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointGIntensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointGIntensity(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointGIntensity(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointBX(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointBX(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointBX(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointBY(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointBY(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointBY(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeColorPointBIntensity(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeColorPointBIntensity(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeColorPointBIntensity(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeEnhancedCurrentHue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeEnhancedColorMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorLoopActive(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorLoopDirection(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorLoopTime(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorLoopStartEnhancedHue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorLoopStoredEnhancedHue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorCapabilities(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorTempPhysicalMinMireds(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeColorTempPhysicalMaxMireds(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCoupleColorTempToLevelMinMireds(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeStartUpColorTemperatureMireds(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeStartUpColorTemperatureMireds(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeStartUpColorTemperatureMireds(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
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