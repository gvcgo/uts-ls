import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as QuartzCore from 'QuartzCore';

/**
 * Metadata describing how extended dynamic range (EDR) values should be tone mapped.
 */
export class CAEDRMetadata extends ObjectiveC.NSObject{
    /**
     * Creates EDR metadata for HDR10 content based on the luminance characteristics of a mastering display.
     * @paramLabel displayInfo
     * @paramLabel contentInfo
     * @paramLabel opticalOutputScale
     */
    static hdr10(displayInfo: Foundation.Data, contentInfo: Foundation.Data, opticalOutputScale: Swift.Float): QuartzCore.CAEDRMetadata;
    /**
     * Creates EDR metadata for HDR10 content based on the luminance characteristics of a mastering display.
     * @paramLabel minLuminance
     * @paramLabel maxLuminance
     * @paramLabel opticalOutputScale
     */
    static hdr10(minLuminance: Swift.Float, maxLuminance: Swift.Float, opticalOutputScale: Swift.Float): QuartzCore.CAEDRMetadata;
    /**
     * Extended dynamic range (EDR) metadata for the Hybrid Log-Gamma (HLG) transfer function.
     */
    static hlg: QuartzCore.CAEDRMetadata
    static isAvailable: Swift.Bool
}