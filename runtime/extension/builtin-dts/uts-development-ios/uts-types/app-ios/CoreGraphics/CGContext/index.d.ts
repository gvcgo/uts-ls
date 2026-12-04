import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A Quartz 2D drawing environment.
 */
export class CGContext{
    /**
     * Creates a PDF graphics context.
     * @paramLabel data
     * @paramLabel width
     * @paramLabel height
     * @paramLabel bitsPerComponent
     * @paramLabel bytesPerRow
     * @paramLabel space
     * @paramLabel bitmapInfo
     * @paramLabel releaseCallback
     * @paramLabel releaseInfo
     */
    constructor(data: Swift.UnsafeMutableRawPointer, width: Swift.Int, height: Swift.Int, bitsPerComponent: Swift.Int, bytesPerRow: Swift.Int, space: CoreGraphics.CGColorSpace, bitmapInfo: Swift.UInt32, releaseCallback: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer])=> void, releaseInfo: Swift.UnsafeMutableRawPointer);
    /**
     * Creates a PDF graphics context.
     * @paramLabel data
     * @paramLabel width
     * @paramLabel height
     * @paramLabel bitsPerComponent
     * @paramLabel bytesPerRow
     * @paramLabel space
     * @paramLabel bitmapInfo
     */
    constructor(data: Swift.UnsafeMutableRawPointer, width: Swift.Int, height: Swift.Int, bitsPerComponent: Swift.Int, bytesPerRow: Swift.Int, space: CoreGraphics.CGColorSpace, bitmapInfo: Swift.UInt32);
    /**
     * Returns a pointer to the image data associated with a bitmap context.
     */
    data: Swift.UnsafeMutableRawPointer
    /**
     * Returns the width in pixels of a bitmap context.
     */
    width: Swift.Int
    /**
     * Returns the height in pixels of a bitmap context.
     */
    height: Swift.Int
    /**
     * Returns the bits per component of a bitmap context.
     */
    bitsPerComponent: Swift.Int
    /**
     * Returns the bits per pixel of a bitmap context.
     */
    bitsPerPixel: Swift.Int
    /**
     * Returns the bytes per row of a bitmap context.
     */
    bytesPerRow: Swift.Int
    /**
     * Returns the color space of a bitmap context.
     */
    colorSpace: CoreGraphics.CGColorSpace
    /**
     * Returns the alpha information associated with the context, which indicates how a bitmap context handles the alpha component.
     */
    alphaInfo: CoreGraphics.CGImageAlphaInfo
    /**
     * Obtains the bitmap information associated with a bitmap graphics context.
     */
    bitmapInfo: CoreGraphics.CGBitmapInfo
    /**
     * Creates and returns a CGImage from the pixel data in a bitmap graphics context.
     */
    makeImage(): CoreGraphics.CGImage;
    /**
     * Returns the type identifier for a graphics context.
     */
    static typeID: Swift.UInt
    /**
     * Pushes a copy of the current graphics state onto the graphics state stack for the context.
     */
    saveGState(): void;
    /**
     * Sets the current graphics state to the state most recently saved.
     */
    restoreGState(): void;
    /**
     * Changes the scale of the user coordinate system in a context.
     * @paramLabel x
     * @paramLabel y
     */
    scaleBy(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): void;
    /**
     * Changes the origin of the user coordinate system in a context.
     * @paramLabel x
     * @paramLabel y
     */
    translateBy(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): void;
    /**
     * Rotates the user coordinate system in a context.
     * @paramLabel by
     */
    rotate(by: CoreGraphics.CGFloat): void;
    /**
     * Transforms the user coordinate system in a context using a specified matrix.
     * @paramLabel _
     */
    concatenate(param1: CoreFoundation.CGAffineTransform): void;
    /**
     * Returns the current transformation matrix.
     */
    ctm: CoreFoundation.CGAffineTransform
    /**
     * Sets the line width for a graphics context.
     * @paramLabel _
     */
    setLineWidth(param1: CoreGraphics.CGFloat): void;
    /**
     * Sets the style for the endpoints of lines drawn in a graphics context.
     * @paramLabel _
     */
    setLineCap(param1: CoreGraphics.CGLineCap): void;
    /**
     * Sets the style for the joins of connected lines in a graphics context.
     * @paramLabel _
     */
    setLineJoin(param1: CoreGraphics.CGLineJoin): void;
    /**
     * Sets the miter limit for the joins of connected lines in a graphics context.
     * @paramLabel _
     */
    setMiterLimit(param1: CoreGraphics.CGFloat): void;
    /**
     * Sets the accuracy of curved paths in a graphics context.
     * @paramLabel _
     */
    setFlatness(param1: CoreGraphics.CGFloat): void;
    /**
     * Sets the opacity level for objects drawn in a graphics context.
     * @paramLabel _
     */
    setAlpha(param1: CoreGraphics.CGFloat): void;
    /**
     * Sets how sample values are composited by a graphics context.
     * @paramLabel _
     */
    setBlendMode(param1: CoreGraphics.CGBlendMode): void;
    /**
     * Creates a new empty path in a graphics context.
     */
    beginPath(): void;
    /**
     * Closes and terminates the current path’s subpath.
     */
    closePath(): void;
    /**
     * Adds a rectangular path to the current path.
     * @paramLabel _
     */
    addRect(param1: CoreFoundation.CGRect): void;
    /**
     * Adds an ellipse that fits inside the specified rectangle.
     * @paramLabel in
     */
    addEllipse(_in: CoreFoundation.CGRect): void;
    /**
     * Adds a previously created path object to the current path in a graphics context.
     * @paramLabel _
     */
    addPath(param1: CoreGraphics.CGPath): void;
    /**
     * Replaces the path in the graphics context with the stroked version of the path.
     */
    replacePathWithStrokedPath(): void;
    /**
     * Indicates whether the current path contains any subpaths.
     */
    isPathEmpty: Swift.Bool
    /**
     * Returns the current point in a non-empty path.
     */
    currentPointOfPath: CoreFoundation.CGPoint
    /**
     * Returns the smallest rectangle that contains the current path.
     */
    boundingBoxOfPath: CoreFoundation.CGRect
    /**
     * Returns a path object built from the current path information in a graphics context.
     */
    path: CoreGraphics.CGPath
    /**
     * Checks to see whether the specified point is contained in the current path.
     * @paramLabel _
     * @paramLabel mode
     */
    pathContains(param1: CoreFoundation.CGPoint, mode: CoreGraphics.CGPathDrawingMode): Swift.Bool;
    /**
     * Draws the current path using the provided drawing mode.
     * @paramLabel using
     */
    drawPath(using: CoreGraphics.CGPathDrawingMode): void;
    /**
     * Paints a line along the current path.
     */
    strokePath(): void;
    /**
     * Paints the areas contained within the provided rectangles, using the fill color in the current graphics state.
     * @paramLabel _
     */
    fill(param1: CoreFoundation.CGRect): void;
    /**
     * Paints a rectangular path, using the specified line width.
     * @paramLabel _
     */
    stroke(param1: CoreFoundation.CGRect): void;
    /**
     * Paints a rectangular path, using the specified line width.
     * @paramLabel _
     * @paramLabel width
     */
    stroke(param1: CoreFoundation.CGRect, width: CoreGraphics.CGFloat): void;
    /**
     * Paints a transparent rectangle.
     * @paramLabel _
     */
    clear(param1: CoreFoundation.CGRect): void;
    /**
     * Paints the area of the ellipse that fits inside the provided rectangle, using the fill color in the current graphics state.
     * @paramLabel in
     */
    fillEllipse(_in: CoreFoundation.CGRect): void;
    /**
     * Strokes an ellipse that fits inside the specified rectangle.
     * @paramLabel in
     */
    strokeEllipse(_in: CoreFoundation.CGRect): void;
    resetClip(): void;
    /**
     * Maps a mask into the specified rectangle and intersects it with the current clipping area of the graphics context.
     * @paramLabel to
     * @paramLabel mask
     */
    clip(to: CoreFoundation.CGRect, mask: CoreGraphics.CGImage): void;
    /**
     * Returns the bounding box of a clipping path.
     */
    boundingBoxOfClipPath: CoreFoundation.CGRect
    /**
     * Maps a mask into the specified rectangle and intersects it with the current clipping area of the graphics context.
     * @paramLabel to
     */
    clip(to: CoreFoundation.CGRect): void;
    /**
     * Sets the current fill color to a value in the DeviceRGB color space.
     * @paramLabel _
     */
    setFillColor(param1: CoreGraphics.CGColor): void;
    /**
     * Sets the current stroke color to a value in the DeviceRGB color space.
     * @paramLabel _
     */
    setStrokeColor(param1: CoreGraphics.CGColor): void;
    /**
     * Sets the fill color space in a graphics context.
     * @paramLabel _
     */
    setFillColorSpace(param1: CoreGraphics.CGColorSpace): void;
    /**
     * Sets the stroke color space in a graphics context.
     * @paramLabel _
     */
    setStrokeColorSpace(param1: CoreGraphics.CGColorSpace): void;
    /**
     * Sets the current fill color to a value in the DeviceRGB color space.
     * @paramLabel _
     */
    setFillColor(param1: Swift.UnsafePointer<CoreGraphics.CGFloat>): void;
    /**
     * Sets the current stroke color to a value in the DeviceRGB color space.
     * @paramLabel _
     */
    setStrokeColor(param1: Swift.UnsafePointer<CoreGraphics.CGFloat>): void;
    /**
     * Sets the fill pattern in the specified graphics context.
     * @paramLabel _
     * @paramLabel colorComponents
     */
    setFillPattern(param1: CoreGraphics.CGPattern, colorComponents: Swift.UnsafePointer<CoreGraphics.CGFloat>): void;
    /**
     * Sets the stroke pattern in the specified graphics context.
     * @paramLabel _
     * @paramLabel colorComponents
     */
    setStrokePattern(param1: CoreGraphics.CGPattern, colorComponents: Swift.UnsafePointer<CoreGraphics.CGFloat>): void;
    /**
     * Sets the pattern phase of a context.
     * @paramLabel _
     */
    setPatternPhase(param1: CoreFoundation.CGSize): void;
    /**
     * Sets the current fill color to a value in the DeviceRGB color space.
     * @paramLabel gray
     * @paramLabel alpha
     */
    setFillColor(gray: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): void;
    /**
     * Sets the current stroke color to a value in the DeviceRGB color space.
     * @paramLabel gray
     * @paramLabel alpha
     */
    setStrokeColor(gray: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): void;
    /**
     * Sets the current fill color to a value in the DeviceRGB color space.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    setFillColor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): void;
    /**
     * Sets the current stroke color to a value in the DeviceRGB color space.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    setStrokeColor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): void;
    /**
     * Sets the current fill color to a value in the DeviceRGB color space.
     * @paramLabel cyan
     * @paramLabel magenta
     * @paramLabel yellow
     * @paramLabel black
     * @paramLabel alpha
     */
    setFillColor(cyan: CoreGraphics.CGFloat, magenta: CoreGraphics.CGFloat, yellow: CoreGraphics.CGFloat, black: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): void;
    /**
     * Sets the current stroke color to a value in the DeviceRGB color space.
     * @paramLabel cyan
     * @paramLabel magenta
     * @paramLabel yellow
     * @paramLabel black
     * @paramLabel alpha
     */
    setStrokeColor(cyan: CoreGraphics.CGFloat, magenta: CoreGraphics.CGFloat, yellow: CoreGraphics.CGFloat, black: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): void;
    /**
     * Sets the rendering intent in the current graphics state.
     * @paramLabel _
     */
    setRenderingIntent(param1: CoreGraphics.CGColorRenderingIntent): void;
    /**
     * Returns the current level of interpolation quality for a graphics context.
     */
    interpolationQuality: CoreGraphics.CGInterpolationQuality
    /**
     * Enables shadowing with color a graphics context.
     * @paramLabel offset
     * @paramLabel blur
     * @paramLabel color
     */
    setShadow(offset: CoreFoundation.CGSize, blur: CoreGraphics.CGFloat, color: CoreGraphics.CGColor): void;
    /**
     * Enables shadowing with color a graphics context.
     * @paramLabel offset
     * @paramLabel blur
     */
    setShadow(offset: CoreFoundation.CGSize, blur: CoreGraphics.CGFloat): void;
    /**
     * Paints a gradient fill that varies along the line defined by the provided starting and ending points.
     * @paramLabel _
     * @paramLabel start
     * @paramLabel end
     * @paramLabel options
     */
    drawLinearGradient(param1: CoreGraphics.CGGradient, start: CoreFoundation.CGPoint, end: CoreFoundation.CGPoint, options: CoreGraphics.CGGradientDrawingOptions): void;
    /**
     * Paints a gradient fill that varies along the area defined by the provided starting and ending circles.
     * @paramLabel _
     * @paramLabel startCenter
     * @paramLabel startRadius
     * @paramLabel endCenter
     * @paramLabel endRadius
     * @paramLabel options
     */
    drawRadialGradient(param1: CoreGraphics.CGGradient, startCenter: CoreFoundation.CGPoint, startRadius: CoreGraphics.CGFloat, endCenter: CoreFoundation.CGPoint, endRadius: CoreGraphics.CGFloat, options: CoreGraphics.CGGradientDrawingOptions): void;
    /**
     * Fills the clipping path of a context with the specified shading.
     * @paramLabel _
     */
    drawShading(param1: CoreGraphics.CGShading): void;
    /**
     * Sets the current character spacing.
     * @paramLabel _
     */
    setCharacterSpacing(param1: CoreGraphics.CGFloat): void;
    /**
     * Returns the current text matrix.
     */
    textMatrix: CoreFoundation.CGAffineTransform
    /**
     * Sets the current text drawing mode.
     * @paramLabel _
     */
    setTextDrawingMode(param1: CoreGraphics.CGTextDrawingMode): void;
    /**
     * Sets the platform font in a graphics context.
     * @paramLabel _
     */
    setFont(param1: CoreGraphics.CGFont): void;
    /**
     * Sets the current font size.
     * @paramLabel _
     */
    setFontSize(param1: CoreGraphics.CGFloat): void;
    /**
     * Draws the content of a PDF page into the current graphics context.
     * @paramLabel _
     */
    drawPDFPage(param1: CoreGraphics.CGPDFPage): void;
    /**
     * Starts a new page in a page-based graphics context.
     * @paramLabel mediaBox
     */
    beginPage(mediaBox: Swift.UnsafePointer<CoreFoundation.CGRect>): void;
    /**
     * Ends the current page in a page-based graphics context.
     */
    endPage(): void;
    /**
     * Forces all pending drawing operations in a window context to be rendered immediately to the destination device.
     */
    flush(): void;
    /**
     * Marks a window context for update.
     */
    synchronize(): void;
    /**
     * Sets antialiasing on or off for a graphics context.
     * @paramLabel _
     */
    setShouldAntialias(param1: Swift.Bool): void;
    /**
     * Sets whether or not to allow antialiasing for a graphics context.
     * @paramLabel _
     */
    setAllowsAntialiasing(param1: Swift.Bool): void;
    /**
     * Enables or disables font smoothing in a graphics context.
     * @paramLabel _
     */
    setShouldSmoothFonts(param1: Swift.Bool): void;
    /**
     * Sets whether or not to allow font smoothing for a graphics context.
     * @paramLabel _
     */
    setAllowsFontSmoothing(param1: Swift.Bool): void;
    /**
     * Enables or disables subpixel positioning in a graphics context.
     * @paramLabel _
     */
    setShouldSubpixelPositionFonts(param1: Swift.Bool): void;
    /**
     * Sets whether or not to allow subpixel positioning for a graphics context.
     * @paramLabel _
     */
    setAllowsFontSubpixelPositioning(param1: Swift.Bool): void;
    /**
     * Enables or disables subpixel quantization in a graphics context.
     * @paramLabel _
     */
    setShouldSubpixelQuantizeFonts(param1: Swift.Bool): void;
    /**
     * Sets whether or not to allow subpixel quantization for a graphics context.
     * @paramLabel _
     */
    setAllowsFontSubpixelQuantization(param1: Swift.Bool): void;
    /**
     * Begins a transparency layer.
     * @paramLabel auxiliaryInfo
     */
    beginTransparencyLayer(auxiliaryInfo: CoreFoundation.CFDictionary): void;
    /**
     * Begins a transparency layer.
     * @paramLabel in
     * @paramLabel auxiliaryInfo
     */
    beginTransparencyLayer(_in: CoreFoundation.CGRect, auxiliaryInfo: CoreFoundation.CFDictionary): void;
    /**
     * Ends a transparency layer.
     */
    endTransparencyLayer(): void;
    /**
     * Returns an affine transform that maps user space coordinates to device space coordinates.
     */
    userSpaceToDeviceSpaceTransform: CoreFoundation.CGAffineTransform
    /**
     * Returns a size that is transformed from user space coordinates to device space coordinates.
     * @paramLabel _
     */
    convertToDeviceSpace(param1: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Returns a size that is transformed from device space coordinates to user space coordinates.
     * @paramLabel _
     */
    convertToUserSpace(param1: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Returns a size that is transformed from user space coordinates to device space coordinates.
     * @paramLabel _
     */
    convertToDeviceSpace(param1: CoreFoundation.CGSize): CoreFoundation.CGSize;
    /**
     * Returns a size that is transformed from device space coordinates to user space coordinates.
     * @paramLabel _
     */
    convertToUserSpace(param1: CoreFoundation.CGSize): CoreFoundation.CGSize;
    /**
     * Returns a size that is transformed from user space coordinates to device space coordinates.
     * @paramLabel _
     */
    convertToDeviceSpace(param1: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns a size that is transformed from device space coordinates to user space coordinates.
     * @paramLabel _
     */
    convertToUserSpace(param1: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Creates a PDF graphics context.
     * @paramLabel consumer
     * @paramLabel mediaBox
     * @paramLabel _
     */
    constructor(consumer: CoreGraphics.CGDataConsumer, mediaBox: Swift.UnsafePointer<CoreFoundation.CGRect>, param3: CoreFoundation.CFDictionary);
    /**
     * Creates a PDF graphics context.
     * @paramLabel _
     * @paramLabel mediaBox
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFURL, mediaBox: Swift.UnsafePointer<CoreFoundation.CGRect>, param3: CoreFoundation.CFDictionary);
    /**
     * Closes a PDF document.
     */
    closePDF(): void;
    /**
     * Begins a new page in a PDF graphics context.
     * @paramLabel _
     */
    beginPDFPage(param1: CoreFoundation.CFDictionary): void;
    /**
     * Ends the current page in the PDF graphics context.
     */
    endPDFPage(): void;
    /**
     * Associates custom metadata with the PDF document.
     * @paramLabel _
     */
    addDocumentMetadata(param1: CoreFoundation.CFData): void;
    /**
     * Sets the URL associated with a rectangle in a PDF graphics context.
     * @paramLabel _
     * @paramLabel for
     */
    setURL(param1: CoreFoundation.CFURL, _for: CoreFoundation.CGRect): void;
    /**
     * Sets a destination to jump to when a point in the current page of a PDF graphics context is clicked.
     * @paramLabel _
     * @paramLabel at
     */
    addDestination(param1: CoreFoundation.CFString, at: CoreFoundation.CGPoint): void;
    /**
     * Sets a destination to jump to when a rectangle in the current PDF page is clicked.
     * @paramLabel _
     * @paramLabel for
     */
    setDestination(param1: CoreFoundation.CFString, _for: CoreFoundation.CGRect): void;
    /**
     * Sets the pattern for drawing dashed lines.
     * @paramLabel phase
     * @paramLabel lengths
     */
    setLineDash(phase: CoreGraphics.CGFloat, lengths: CoreGraphics.CGFloat[]): void;
    /**
     * Begins a new subpath at the specified point.
     * @paramLabel to
     */
    move(to: CoreFoundation.CGPoint): void;
    /**
     * Appends a straight line segment from the current point to the specified point.
     * @paramLabel to
     */
    addLine(to: CoreFoundation.CGPoint): void;
    /**
     * Adds a cubic Bézier curve to the current path, with the specified end point and control points.
     * @paramLabel to
     * @paramLabel control1
     * @paramLabel control2
     */
    addCurve(to: CoreFoundation.CGPoint, control1: CoreFoundation.CGPoint, control2: CoreFoundation.CGPoint): void;
    /**
     * Adds a quadratic Bézier curve to the current path, with the specified end point and control point.
     * @paramLabel to
     * @paramLabel control
     */
    addQuadCurve(to: CoreFoundation.CGPoint, control: CoreFoundation.CGPoint): void;
    /**
     * Adds a set of rectangular paths to the current path.
     * @paramLabel _
     */
    addRects(param1: CoreFoundation.CGRect[]): void;
    /**
     * Adds a sequence of connected straight-line segments to the current path.
     * @paramLabel between
     */
    addLines(between: CoreFoundation.CGPoint[]): void;
    /**
     * Adds an arc of a circle to the current path, specified with a radius and two tangent lines.
     * @paramLabel center
     * @paramLabel radius
     * @paramLabel startAngle
     * @paramLabel endAngle
     * @paramLabel clockwise
     */
    addArc(center: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, startAngle: CoreGraphics.CGFloat, endAngle: CoreGraphics.CGFloat, clockwise: Swift.Bool): void;
    /**
     * Adds an arc of a circle to the current path, specified with a radius and two tangent lines.
     * @paramLabel tangent1End
     * @paramLabel tangent2End
     * @paramLabel radius
     */
    addArc(tangent1End: CoreFoundation.CGPoint, tangent2End: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat): void;
    /**
     * Paints the area within the current path, as determined by the specified fill rule.
     * @paramLabel using
     */
    fillPath(using: CoreGraphics.CGPathFillRule): void;
    /**
     * Maps a mask into the specified rectangle and intersects it with the current clipping area of the graphics context.
     * @paramLabel using
     */
    clip(using: CoreGraphics.CGPathFillRule): void;
    /**
     * Paints the areas contained within the provided rectangles, using the fill color in the current graphics state.
     * @paramLabel _
     */
    fill(param1: CoreFoundation.CGRect[]): void;
    /**
     * Strokes a sequence of line segments.
     * @paramLabel between
     */
    strokeLineSegments(between: CoreFoundation.CGPoint[]): void;
    /**
     * Maps a mask into the specified rectangle and intersects it with the current clipping area of the graphics context.
     * @paramLabel to
     */
    clip(to: CoreFoundation.CGRect[]): void;
    /**
     * Draws the contents of a layer object into the specified rectangle.
     * @paramLabel _
     * @paramLabel in
     * @paramLabel byTiling
     */
    draw(param1: CoreGraphics.CGImage, _in: CoreFoundation.CGRect, byTiling: Swift.Bool): void;
    /**
     * Returns the location at which text is drawn.
     */
    textPosition: CoreFoundation.CGPoint
    /**
     * Draws a set of glyphs at a set of corresponding positions.
     * @paramLabel _
     * @paramLabel at
     */
    showGlyphs(param1: Swift.UInt16[], at: CoreFoundation.CGPoint[]): void;
    /**
     * Draws the contents of a layer object into the specified rectangle.
     * @paramLabel _
     * @paramLabel in
     */
    draw(param1: CoreGraphics.CGLayer, _in: CoreFoundation.CGRect): void;
    /**
     * Draws the contents of a layer object into the specified rectangle.
     * @paramLabel _
     * @paramLabel at
     */
    draw(param1: CoreGraphics.CGLayer, at: CoreFoundation.CGPoint): void;
}