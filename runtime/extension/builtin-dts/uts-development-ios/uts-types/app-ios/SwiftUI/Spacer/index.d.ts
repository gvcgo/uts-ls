import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A flexible space that expands along the major axis of its containing stack
 
layout, or on both axes if not contained in a stack.
 */
export class Spacer{
    /**
     * The minimum length this spacer can be shrunk to, along the axis or axes
 
of expansion.
     */
    minLength: CoreGraphics.CGFloat
    /**
     * @paramLabel minLength
     */
    constructor(minLength: CoreGraphics.CGFloat);
}