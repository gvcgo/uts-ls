import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CALayerContentsGravity{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The content is horizontally and vertically centered in the bounds rectangle.
     */
    static center: QuartzCore.CALayerContentsGravity
    /**
     * The content is horizontally centered at the top-edge of the bounds rectangle.
     */
    static top: QuartzCore.CALayerContentsGravity
    /**
     * The content is horizontally centered at the bottom-edge of the bounds rectangle.
     */
    static bottom: QuartzCore.CALayerContentsGravity
    /**
     * The content is vertically centered at the left-edge of the bounds rectangle.
     */
    static left: QuartzCore.CALayerContentsGravity
    /**
     * The content is vertically centered at the right-edge of the bounds rectangle.
     */
    static right: QuartzCore.CALayerContentsGravity
    /**
     * The content is positioned in the top-left corner of the bounds rectangle.
     */
    static topLeft: QuartzCore.CALayerContentsGravity
    /**
     * The content is positioned in the top-right corner of the bounds rectangle.
     */
    static topRight: QuartzCore.CALayerContentsGravity
    /**
     * The content is positioned in the bottom-left corner of the bounds rectangle.
     */
    static bottomLeft: QuartzCore.CALayerContentsGravity
    /**
     * The content is positioned in the bottom-right corner of the bounds rectangle.
     */
    static bottomRight: QuartzCore.CALayerContentsGravity
    /**
     * The content is resized to fit the entire bounds rectangle.
     */
    static resize: QuartzCore.CALayerContentsGravity
    /**
     * The content is resized to fit the bounds rectangle, preserving the aspect of the content. If the content does not completely fill the bounds rectangle, the content is centered in the partial axis.
     */
    static resizeAspect: QuartzCore.CALayerContentsGravity
    /**
     * The content is resized to completely fill the bounds rectangle, while still preserving the aspect of the content. The content is centered in the axis it exceeds.
     */
    static resizeAspectFill: QuartzCore.CALayerContentsGravity
}