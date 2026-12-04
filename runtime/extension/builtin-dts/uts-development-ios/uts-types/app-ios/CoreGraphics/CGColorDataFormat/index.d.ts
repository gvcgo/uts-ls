import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

export class CGColorDataFormat{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel colorspace_info
     * @paramLabel bitmap_info
     * @paramLabel bits_per_component
     * @paramLabel bytes_per_row
     * @paramLabel intent
     * @paramLabel decode
     */
    constructor(version: Swift.UInt32, colorspace_info: Swift.Unmanaged<Swift.Unmanaged>, bitmap_info: CoreGraphics.CGBitmapInfo, bits_per_component: Swift.Int, bytes_per_row: Swift.Int, intent: CoreGraphics.CGColorRenderingIntent, decode: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>);
}