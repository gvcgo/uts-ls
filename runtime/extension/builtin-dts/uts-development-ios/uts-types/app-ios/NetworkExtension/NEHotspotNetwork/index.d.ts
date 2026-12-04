import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

/**
 * Information about a Wi-Fi network associated with a command or a response.
 */
export class NEHotspotNetwork extends ObjectiveC.NSObject{
    /**
     * The SSID for the Wi-Fi network.
     */
    ssid: Swift.String
    /**
     * The BSSID for the Wi-Fi network.
     */
    bssid: Swift.String
    securityType: NetworkExtension.NEHotspotNetworkSecurityType
    /**
     * @paramLabel completionHandler
     */
    static fetchCurrent(completionHandler: (param0: (NetworkExtension.NEHotspotNetwork))=> void): void;
    static fetchCurrent(): NetworkExtension.NEHotspotNetwork;
    constructor();
    /**
     * The recent signal strength for the Wi-Fi network.
     */
    signalStrength: Swift.Double
    /**
     * Indicates whether the network is secure
     */
    isSecure: Swift.Bool
    /**
     * Indicates whether the network was joined automatically or was joined explicitly by the user.
     */
    didAutoJoin: Swift.Bool
    /**
     * Indicates whether the network was just joined.
     */
    didJustJoin: Swift.Bool
    /**
     * Indicates whether the calling Hotspot Helper is the chosen helper for this network.
     */
    isChosenHelper: Swift.Bool
    /**
     * Indicate the level of confidence in being able to handle the network.
     * @paramLabel _
     */
    setConfidence(param1: NetworkExtension.NEHotspotHelperConfidence): void;
    /**
     * Provide the password for a protected network.
     * @paramLabel _
     */
    setPassword(param1: Swift.String): void;
}