export * from "./Code"

import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

export class NETunnelProviderError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static networkSettingsInvalid: NetworkExtension.NETunnelProviderError.Code
    static networkSettingsCanceled: NetworkExtension.NETunnelProviderError.Code
    static networkSettingsFailed: NetworkExtension.NETunnelProviderError.Code
}