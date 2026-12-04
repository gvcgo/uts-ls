import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A class that provides predefined padding policies for common tasks.    
 */
export class MPSNNDefaultPadding extends ObjectiveC.NSObject{
    /**
     * @paramLabel method
     */
    constructor(method: MetalPerformanceShaders.MPSNNPaddingMethod);
    static forTensorflowAveragePooling(): MPSNNDefaultPadding;
    static forTensorflowAveragePoolingValidOnly(): MPSNNDefaultPadding;
    label(): Swift.String;
    constructor();
}