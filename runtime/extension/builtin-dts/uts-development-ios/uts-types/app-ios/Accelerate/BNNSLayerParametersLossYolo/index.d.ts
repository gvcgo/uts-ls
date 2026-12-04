import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a You Only Look Once (YOLO) loss layer.
 */
export class BNNSLayerParametersLossYolo{
    /**
     * Returns a new You Only Look Once (YOLO) loss layer parameters structure from the specified parameters.
     * @paramLabel function
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel reduction
     * @paramLabel huber_delta
     * @paramLabel number_of_grid_columns
     * @paramLabel number_of_grid_rows
     * @paramLabel number_of_anchor_boxes
     * @paramLabel anchor_box_size
     * @paramLabel rescore
     * @paramLabel scale_xy
     * @paramLabel scale_wh
     * @paramLabel scale_object
     * @paramLabel scale_no_object
     * @paramLabel scale_classification
     * @paramLabel object_minimum_iou
     * @paramLabel no_object_maximum_iou
     * @paramLabel anchors_data
     */
    constructor(_function: Accelerate.BNNSLossFunction, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, reduction: Accelerate.BNNSLossReductionFunction, huber_delta: Swift.Float, number_of_grid_columns: Swift.Int, number_of_grid_rows: Swift.Int, number_of_anchor_boxes: Swift.Int, anchor_box_size: Swift.Int, rescore: Swift.Bool, scale_xy: Swift.Float, scale_wh: Swift.Float, scale_object: Swift.Float, scale_no_object: Swift.Float, scale_classification: Swift.Float, object_minimum_iou: Swift.Float, no_object_maximum_iou: Swift.Float, anchors_data: Swift.UnsafeMutablePointer<Swift.Float>);
}