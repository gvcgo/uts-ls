import * as ObjectiveC from 'ObjectiveC';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An encapsulation of the configuration of a provider object.
 */
export class CXProviderConfiguration extends ObjectiveC.NSObject{
    /**
     * The localized name of the provider.
     */
    localizedName: Swift.String
    /**
     * The name of the sound resource in the app bundle to be used for the provider ringtone.
     */
    ringtoneSound: Swift.String
    /**
     * The PNG data for the icon image to be displayed for the provider.
     */
    iconTemplateImageData: Foundation.Data
    /**
     * The maximum number of call groups.
     */
    maximumCallGroups: Swift.Int
    /**
     * The maximum number of calls per call group.
     */
    maximumCallsPerCallGroup: Swift.Int
    /**
     * A Boolean value that indicates whether the provider includes a call in the system’s Recents list after the call ends.
     */
    includesCallsInRecents: Swift.Bool
    /**
     * A Boolean value that indicates whether the provider supports video in addition to audio.
     */
    supportsVideo: Swift.Bool
    /**
     * Initializes a configuration with the specified localized name.
     */
    constructor();
    /**
     * Initializes a configuration with the specified localized name.
     * @paramLabel localizedName
     */
    constructor(localizedName: Swift.String);
    /**
     * The supported handle types.
     */
    supportedHandleTypes: Swift.Set<CallKit.CXHandle.HandleType>
}