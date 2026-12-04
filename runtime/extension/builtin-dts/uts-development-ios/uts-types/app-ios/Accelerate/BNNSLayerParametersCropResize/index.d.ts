import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A set of parameters that describe a crop-resize operation.
 */
export class BNNSLayerParametersCropResize{
    /**
     * Creates a new empty layer parameters structure.
     */
    constructor();
    /**
     * Creates a new empty layer parameters structure.
     * @paramLabel normalized_coordinates
     * @paramLabel spatial_scale
     * @paramLabel extrapolation_value
     * @paramLabel sampling_mode
     * @paramLabel box_coordinate_mode
     * @paramLabel method
     */
    constructor(normalized_coordinates: Swift.Bool, spatial_scale: Swift.Float, extrapolation_value: Swift.Float, sampling_mode: Accelerate.BNNSLinearSamplingMode, box_coordinate_mode: Accelerate.BNNSBoxCoordinateMode, method: Accelerate.BNNSInterpolationMethod);
}