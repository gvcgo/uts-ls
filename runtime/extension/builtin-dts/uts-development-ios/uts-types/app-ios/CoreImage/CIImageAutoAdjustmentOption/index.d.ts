import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

export class CIImageAutoAdjustmentOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key used to specify whether to return enhancement filters.
     */
    static enhance: CoreImage.CIImageAutoAdjustmentOption
    /**
     * A key used to specify whether to return a red eye filter.
     */
    static redEye: CoreImage.CIImageAutoAdjustmentOption
    /**
     * A key used to specify an array of features that you want to apply enhancement and red eye filters to.
     */
    static features: CoreImage.CIImageAutoAdjustmentOption
    /**
     * A key used to specify whether to return a filter that crops the image to focus on detected features.
     */
    static crop: CoreImage.CIImageAutoAdjustmentOption
    /**
     * A key used to specify whether to return a filter that rotates the image to keep a level perspective.
     */
    static level: CoreImage.CIImageAutoAdjustmentOption
}