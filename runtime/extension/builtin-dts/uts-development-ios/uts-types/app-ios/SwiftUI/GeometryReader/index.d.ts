import * as SwiftUI from 'SwiftUI';

/**
 * A container view that defines its content as a function of its own size and
 
coordinate space.
 */
export class GeometryReader<Content>{
    content: (param0: (SwiftUI.GeometryProxy))=> Content
    /**
     * @paramLabel content
     */
    constructor<Content>(content: (param0: (SwiftUI.GeometryProxy))=> Content);
}