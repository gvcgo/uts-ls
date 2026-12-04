import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreImage from 'CoreImage';
import * as CreateMLComponents from 'CreateMLComponents';

export class ImageReader{
    constructor();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: Foundation.URL, eventHandler: (param0: (CreateMLComponents.Event))=> void): CoreImage.CIImage;
    /**
     * @paramLabel url
     */
    static read(url: Foundation.URL): CoreImage.CIImage;
    debugDescription: Swift.String
}