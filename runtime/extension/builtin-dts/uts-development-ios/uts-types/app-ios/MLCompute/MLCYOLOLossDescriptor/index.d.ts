import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The configuration object you use to create the YOLO loss layer.
 */
export class MLCYOLOLossDescriptor extends ObjectiveC.NSObject{
    /**
     * The number of anchor boxes you use to detect an object in each grid cell.
     */
    anchorBoxCount: Swift.Int
    /**
     * Data that contains the width and height for all the anchor boxes.
     */
    anchorBoxes: Foundation.Data
    /**
     * A Boolean that indicates whether the layer scales the object confidence loss by the intersection over union (IOU) overlap.
     */
    shouldRescore: Swift.Bool
    /**
     * The scale factor you use for spatial position loss and loss gradient.
     */
    scaleSpatialPositionLoss: Swift.Float
    /**
     * The scale factor you use for spatial size loss and loss gradient.
     */
    scaleSpatialSizeLoss: Swift.Float
    /**
     * The scale factor you use for no object confidence loss and loss gradient.
     */
    scaleNoObjectConfidenceLoss: Swift.Float
    /**
     * The scale factor you use for object confidence loss and loss gradient.
     */
    scaleObjectConfidenceLoss: Swift.Float
    /**
     * The scale factor you use for loss when there are no object classes, and for loss gradient.
     */
    scaleClassLoss: Swift.Float
    /**
     * The positive intersection over union (IOU).
     */
    minimumIOUForObjectPresence: Swift.Float
    /**
     * The negative intersection over union (IOU).
     */
    maximumIOUForObjectAbsence: Swift.Float
    /**
     * Creates a YOLO loss filter descriptor with the anchor box data and number of anchor boxes you specify.
     * @paramLabel anchorBoxes
     * @paramLabel anchorBoxCount
     */
    constructor(anchorBoxes: Foundation.Data, anchorBoxCount: Swift.Int);
}