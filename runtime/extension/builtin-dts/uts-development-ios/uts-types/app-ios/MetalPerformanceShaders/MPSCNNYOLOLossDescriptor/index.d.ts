import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that specifies properties used by a YOLO loss kernel.
 */
export class MPSCNNYOLOLossDescriptor extends ObjectiveC.NSObject{
    xyLossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor
    whLossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor
    confidenceLossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor
    classesLossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    reduceAcrossBatch: Swift.Bool
    rescore: Swift.Bool
    scaleXY: Swift.Float
    scaleWH: Swift.Float
    scaleNoObject: Swift.Float
    scaleObject: Swift.Float
    scaleClass: Swift.Float
    minIOUForObjectPresence: Swift.Float
    maxIOUForObjectAbsence: Swift.Float
    numberOfAnchorBoxes: Swift.Int
    anchorBoxes: Foundation.Data
    /**
     * @paramLabel withXYLossType
     * @paramLabel whLossType
     * @paramLabel confidenceLossType
     * @paramLabel classesLossType
     * @paramLabel reductionType
     * @paramLabel anchorBoxes
     * @paramLabel numberOfAnchorBoxes
     */
    static cnnLossDescriptor(withXYLossType: MetalPerformanceShaders.MPSCNNLossType, whLossType: MetalPerformanceShaders.MPSCNNLossType, confidenceLossType: MetalPerformanceShaders.MPSCNNLossType, classesLossType: MetalPerformanceShaders.MPSCNNLossType, reductionType: MetalPerformanceShaders.MPSCNNReductionType, anchorBoxes: Foundation.Data, numberOfAnchorBoxes: Swift.Int): MetalPerformanceShaders.MPSCNNYOLOLossDescriptor;
}