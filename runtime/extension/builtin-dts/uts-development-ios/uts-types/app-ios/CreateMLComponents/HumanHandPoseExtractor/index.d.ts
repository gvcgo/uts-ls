import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';
import * as CreateMLComponents from 'CreateMLComponents';

export class HumanHandPoseExtractor{
    constructor();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: CoreImage.CIImage, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.Pose[];
    debugDescription: Swift.String
}