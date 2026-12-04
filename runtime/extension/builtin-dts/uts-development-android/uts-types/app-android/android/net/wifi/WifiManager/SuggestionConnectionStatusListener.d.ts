import WifiNetworkSuggestion from '../../../../android/net/wifi/WifiNetworkSuggestion';
import Class from '../../../../java/lang/Class';
export default interface SuggestionConnectionStatusListener {
    onConnectionStatus(param0: WifiNetworkSuggestion, param1: number): void;
}
