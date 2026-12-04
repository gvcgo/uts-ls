import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AUSamplerBankPresetData{
    /**
     * @paramLabel bankURL
     * @paramLabel bankMSB
     * @paramLabel bankLSB
     * @paramLabel presetID
     * @paramLabel reserved
     */
    constructor(bankURL: Swift.Unmanaged<CoreFoundation.CFURL>, bankMSB: Swift.UInt8, bankLSB: Swift.UInt8, presetID: Swift.UInt8, reserved: Swift.UInt8);
}