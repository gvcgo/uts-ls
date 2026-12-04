import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AUSamplerInstrumentData{
    /**
     * @paramLabel fileURL
     * @paramLabel instrumentType
     * @paramLabel bankMSB
     * @paramLabel bankLSB
     * @paramLabel presetID
     */
    constructor(fileURL: Swift.Unmanaged<CoreFoundation.CFURL>, instrumentType: Swift.UInt8, bankMSB: Swift.UInt8, bankLSB: Swift.UInt8, presetID: Swift.UInt8);
}