import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that asynchronously loads and displays an image.
 */
export class AsyncImage<Content>{
    /**
     * Loads and displays a modifiable image from the specified URL in phases.
     * @paramLabel url
     * @paramLabel scale
     */
    constructor<Content = SwiftUI.Image>(url: Foundation.URL, scale: CoreGraphics.CGFloat);
    /**
     * Loads and displays a modifiable image from the specified URL in phases.
     * @paramLabel url
     * @paramLabel scale
     * @paramLabel content
     * @paramLabel placeholder
     */
    constructor<Content = SwiftUI._ConditionalContent<I, I, P>(url: Foundation.URL, scale: CoreGraphics.CGFloat, content: (param0: (SwiftUI.Image))=> I, placeholder: (param0: void)=> P);
    /**
     * Loads and displays a modifiable image from the specified URL in phases.
     * @paramLabel url
     * @paramLabel scale
     * @paramLabel transaction
     * @paramLabel content
     */
    constructor<Content>(url: Foundation.URL, scale: CoreGraphics.CGFloat, transaction: SwiftUI.Transaction, content: (param0: (SwiftUI.AsyncImagePhase))=> Content);
    /**
     * The content and behavior of the view.
     */
    body: some
}