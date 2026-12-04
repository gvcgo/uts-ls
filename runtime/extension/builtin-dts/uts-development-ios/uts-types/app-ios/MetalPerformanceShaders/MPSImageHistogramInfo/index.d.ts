import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The information used to compute the histogram channels of an image.
 */
export class MPSImageHistogramInfo{
    constructor();
    /**
     * @paramLabel numberOfHistogramEntries
     * @paramLabel histogramForAlpha
     * @paramLabel minPixelValue
     * @paramLabel maxPixelValue
     */
    constructor(numberOfHistogramEntries: Swift.Int, histogramForAlpha: ObjectiveC.ObjCBool, minPixelValue: Swift.SIMD4<Swift.Float>, maxPixelValue: Swift.SIMD4<Swift.Float>);
}