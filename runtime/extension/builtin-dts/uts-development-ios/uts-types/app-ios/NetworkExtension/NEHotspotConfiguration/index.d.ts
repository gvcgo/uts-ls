import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Configuration settings for a Wi-Fi network.
 */
export class NEHotspotConfiguration extends ObjectiveC.NSObject{
    /**
     * The SSID of an open, WEP, WPA/WPA2 personal, or WPA/WPA2 enterprise Wi-Fi network.
     */
    ssid: Swift.String
    /**
     * The string used to match networks against a known SSID prefix.
     */
    ssidPrefix: Swift.String
    /**
     * Restricts the lifetime of a configuration to the operating status of the app that created it.
     */
    joinOnce: Swift.Bool
    /**
     * The number of days the network retains the associated configuration.
     */
    lifeTimeInDays: Foundation.NSNumber
    /**
     * A Boolean value that indicates the visibility of the SSID.
     */
    hidden: Swift.Bool
    /**
     * Creates a new hotspot configuration, identified by an SSID prefix string, for a protected WEP or WPA/WPA2 personal Wi-Fi network.
     * @paramLabel ssid
     */
    constructor(ssid: Swift.String);
    /**
     * Creates a new hotspot configuration, identified by an SSID prefix string, for a protected WEP or WPA/WPA2 personal Wi-Fi network.
     * @paramLabel ssid
     * @paramLabel passphrase
     * @paramLabel isWEP
     */
    constructor(ssid: Swift.String, passphrase: Swift.String, isWEP: Swift.Bool);
    /**
     * Creates a new hotspot configuration, identified by an SSID prefix string, for a protected WEP or WPA/WPA2 personal Wi-Fi network.
     * @paramLabel ssid
     * @paramLabel eapSettings
     */
    constructor(ssid: Swift.String, eapSettings: NetworkExtension.NEHotspotEAPSettings);
    /**
     * Creates a new hotspot configuration, identified by an SSID prefix string, for a protected WEP or WPA/WPA2 personal Wi-Fi network.
     * @paramLabel hs20Settings
     * @paramLabel eapSettings
     */
    constructor(hs20Settings: NetworkExtension.NEHotspotHS20Settings, eapSettings: NetworkExtension.NEHotspotEAPSettings);
    /**
     * Creates a new hotspot configuration, identified by an SSID prefix string, for a protected WEP or WPA/WPA2 personal Wi-Fi network.
     * @paramLabel ssidPrefix
     */
    constructor(ssidPrefix: Swift.String);
    /**
     * Creates a new hotspot configuration, identified by an SSID prefix string, for a protected WEP or WPA/WPA2 personal Wi-Fi network.
     * @paramLabel ssidPrefix
     * @paramLabel passphrase
     * @paramLabel isWEP
     */
    constructor(ssidPrefix: Swift.String, passphrase: Swift.String, isWEP: Swift.Bool);
    /**
     * Creates a new hotspot configuration, identified by an SSID prefix string, for a protected WEP or WPA/WPA2 personal Wi-Fi network.
     */
    constructor();
}