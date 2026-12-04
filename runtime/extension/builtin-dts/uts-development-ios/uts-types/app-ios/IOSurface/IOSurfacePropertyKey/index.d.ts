import * as Swift from 'Swift';
import * as IOSurface from 'IOSurface';

export class IOSurfacePropertyKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static allocSize: IOSurface.IOSurfacePropertyKey
    static width: IOSurface.IOSurfacePropertyKey
    static height: IOSurface.IOSurfacePropertyKey
    static bytesPerRow: IOSurface.IOSurfacePropertyKey
    static bytesPerElement: IOSurface.IOSurfacePropertyKey
    static elementWidth: IOSurface.IOSurfacePropertyKey
    static elementHeight: IOSurface.IOSurfacePropertyKey
    static offset: IOSurface.IOSurfacePropertyKey
    static planeInfo: IOSurface.IOSurfacePropertyKey
    static planeWidth: IOSurface.IOSurfacePropertyKey
    static planeHeight: IOSurface.IOSurfacePropertyKey
    static planeBytesPerRow: IOSurface.IOSurfacePropertyKey
    static planeOffset: IOSurface.IOSurfacePropertyKey
    static planeSize: IOSurface.IOSurfacePropertyKey
    static planeBase: IOSurface.IOSurfacePropertyKey
    static planeBytesPerElement: IOSurface.IOSurfacePropertyKey
    static planeElementWidth: IOSurface.IOSurfacePropertyKey
    static planeElementHeight: IOSurface.IOSurfacePropertyKey
    static cacheMode: IOSurface.IOSurfacePropertyKey
    static pixelFormat: IOSurface.IOSurfacePropertyKey
    static pixelSizeCastingAllowed: IOSurface.IOSurfacePropertyKey
    static name: IOSurface.IOSurfacePropertyKey
    static allocSizeKey: IOSurface.IOSurfacePropertyKey
}