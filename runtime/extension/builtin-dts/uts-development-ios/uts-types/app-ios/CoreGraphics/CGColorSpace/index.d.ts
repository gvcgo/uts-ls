import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A profile that specifies how to interpret a color value for display.
 */
export class CGColorSpace{
    /**
     * The generic CMYK color space.
     */
    static genericCMYK: CoreFoundation.CFString
    /**
     * The Display P3 color space, created by Apple.
     */
    static displayP3: CoreFoundation.CFString
    /**
     * The generic RGB color space with a linear transfer function.
     */
    static genericRGBLinear: CoreFoundation.CFString
    /**
     * The Adobe RGB (1998) color space.
     */
    static adobeRGB1998: CoreFoundation.CFString
    /**
     * The standard Red Green Blue (sRGB) color space.
     */
    static sRGB: CoreFoundation.CFString
    /**
     * The generic gray color space that has an exponential transfer function with a power of 2.2.
     */
    static genericGrayGamma2_2: CoreFoundation.CFString
    /**
     * The XYZ color space, as defined by the CIE 1931 standard.
     */
    static genericXYZ: CoreFoundation.CFString
    /**
     * The generic LAB color space.
     */
    static genericLab: CoreFoundation.CFString
    /**
     * The ACEScg color space.
     */
    static acescgLinear: CoreFoundation.CFString
    /**
     * The recommendation of the International Telecommunication Union (ITU) Radiocommunication sector for the BT.709 color space.
     */
    static itur_709: CoreFoundation.CFString
    static itur_709_PQ: CoreFoundation.CFString
    static itur_709_HLG: CoreFoundation.CFString
    /**
     * The recommendation of the International Telecommunication Union (ITU) Radiocommunication sector for the BT.2020 color space.
     */
    static itur_2020: CoreFoundation.CFString
    static itur_2020_sRGBGamma: CoreFoundation.CFString
    /**
     * The Reference Output Medium Metric (ROMM) RGB color space.
     */
    static rommrgb: CoreFoundation.CFString
    /**
     * The DCI P3 color space, which is the digital cinema standard.
     */
    static dcip3: CoreFoundation.CFString
    static linearITUR_2020: CoreFoundation.CFString
    static extendedITUR_2020: CoreFoundation.CFString
    /**
     * The recommendation of the International Telecommunication Union (ITU) Radiocommunication sector for the BT.2020 color space, with a linear transfer function and extended range values.
     */
    static extendedLinearITUR_2020: CoreFoundation.CFString
    static linearDisplayP3: CoreFoundation.CFString
    static extendedDisplayP3: CoreFoundation.CFString
    /**
     * The Display P3 color space with a linear transfer function and extended-range values.
     */
    static extendedLinearDisplayP3: CoreFoundation.CFString
    static itur_2100_PQ: CoreFoundation.CFString
    static itur_2100_HLG: CoreFoundation.CFString
    static displayP3_PQ: CoreFoundation.CFString
    /**
     * The Display P3 color space, using the HLG transfer function.
     */
    static displayP3_HLG: CoreFoundation.CFString
    static itur_2020_PQ: CoreFoundation.CFString
    /**
     * The recommendation of the International Telecommunication Union (ITU) Radiocommunication sector for the BT.2020 color space, with the HLG transfer function.
     */
    static itur_2020_HLG: CoreFoundation.CFString
    /**
     * The Display P3 color space, using the PQ transfer function.
     */
    static displayP3_PQ_EOTF: CoreFoundation.CFString
    /**
     * The recommendation of the International Telecommunication Union (ITU) Radiocommunication sector for the BT.2020 color space, with the PQ transfer function.
     */
    static itur_2020_PQ_EOTF: CoreFoundation.CFString
    /**
     * The extended sRGB color space.
     */
    static extendedSRGB: CoreFoundation.CFString
    /**
     * The sRGB color space with a linear transfer function.
     */
    static linearSRGB: CoreFoundation.CFString
    /**
     * The sRGB color space with a linear transfer function and extended-range values.
     */
    static extendedLinearSRGB: CoreFoundation.CFString
    /**
     * The extended gray color space.
     */
    static extendedGray: CoreFoundation.CFString
    /**
     * The gray color space using a linear transfer function.
     */
    static linearGray: CoreFoundation.CFString
    /**
     * The extended gray color space with a linear transfer function.
     */
    static extendedLinearGray: CoreFoundation.CFString
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel calibratedGrayWhitePoint
     * @paramLabel blackPoint
     * @paramLabel gamma
     */
    constructor(calibratedGrayWhitePoint: Swift.UnsafePointer<CoreGraphics.CGFloat>, blackPoint: Swift.UnsafePointer<CoreGraphics.CGFloat>, gamma: CoreGraphics.CGFloat);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel calibratedRGBWhitePoint
     * @paramLabel blackPoint
     * @paramLabel gamma
     * @paramLabel matrix
     */
    constructor(calibratedRGBWhitePoint: Swift.UnsafePointer<CoreGraphics.CGFloat>, blackPoint: Swift.UnsafePointer<CoreGraphics.CGFloat>, gamma: Swift.UnsafePointer<CoreGraphics.CGFloat>, matrix: Swift.UnsafePointer<CoreGraphics.CGFloat>);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel labWhitePoint
     * @paramLabel blackPoint
     * @paramLabel range
     */
    constructor(labWhitePoint: Swift.UnsafePointer<CoreGraphics.CGFloat>, blackPoint: Swift.UnsafePointer<CoreGraphics.CGFloat>, range: Swift.UnsafePointer<CoreGraphics.CGFloat>);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel iccData
     */
    constructor(iccData: AnyObject);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel iccBasedNComponents
     * @paramLabel range
     * @paramLabel profile
     * @paramLabel alternate
     */
    constructor(iccBasedNComponents: Swift.Int, range: Swift.UnsafePointer<CoreGraphics.CGFloat>, profile: CoreGraphics.CGDataProvider, alternate: CoreGraphics.CGColorSpace);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel indexedBaseSpace
     * @paramLabel last
     * @paramLabel colorTable
     */
    constructor(indexedBaseSpace: CoreGraphics.CGColorSpace, last: Swift.Int, colorTable: Swift.UnsafePointer<Swift.UInt8>);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel patternBaseSpace
     */
    constructor(patternBaseSpace: CoreGraphics.CGColorSpace);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel name
     */
    constructor(name: CoreFoundation.CFString);
    /**
     * Returns the name used to create the specified color space.
     */
    name: CoreFoundation.CFString
    /**
     * Returns the Core Foundation type identifier for Quartz color spaces.
     */
    static typeID: Swift.UInt
    /**
     * Returns the number of color components in a color space.
     */
    numberOfComponents: Swift.Int
    /**
     * Returns the color space model of the provided color space.
     */
    model: CoreGraphics.CGColorSpaceModel
    /**
     * Returns the base color space of a pattern or indexed color space.
     */
    baseColorSpace: CoreGraphics.CGColorSpace
    /**
     * Returns a copy of the ICC profile data of the provided color space.
     */
    copyICCData(): CoreFoundation.CFData;
    /**
     * Returns whether the RGB color space covers a significant portion of the NTSC color gamut.
     */
    isWideGamutRGB: Swift.Bool
    isHDR(): Swift.Bool;
    /**
     * Returns a Boolean indicating whether the color space can be used as a destination color space.
     */
    supportsOutput: Swift.Bool
    /**
     * Returns a copy of the color space's properties.
     */
    copyPropertyList(): AnyObject;
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel propertyListPlist
     */
    constructor(propertyListPlist: AnyObject);
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel iccProfileData
     */
    constructor(iccProfileData: CoreFoundation.CFData);
    /**
     * Returns a copy of the ICC profile of the provided color space.
     */
    iccData: CoreFoundation.CFData
    /**
     * Creates an ICC-based color space using the ICC profile contained in the specified data.
     * @paramLabel platformColorSpaceRef
     */
    constructor(platformColorSpaceRef: Swift.UnsafeRawPointer);
    /**
     * The entries in the color table of an indexed color space.
     */
    colorTable: Swift.UInt8[]
}