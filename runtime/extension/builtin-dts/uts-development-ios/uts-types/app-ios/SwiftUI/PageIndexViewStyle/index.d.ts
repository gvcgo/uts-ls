export * from "./BackgroundDisplayMode"

import * as SwiftUI from 'SwiftUI';

/**
 * An index view style that places a page index view over its content.
 */
export class PageIndexViewStyle{
    /**
     * Creates a page index view style.
     * @paramLabel backgroundDisplayMode
     */
    constructor(backgroundDisplayMode: SwiftUI.PageIndexViewStyle.BackgroundDisplayMode);
}