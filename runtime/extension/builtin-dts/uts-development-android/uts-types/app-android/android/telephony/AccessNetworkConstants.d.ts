import NgranBands from '../../android/telephony/AccessNetworkConstants/NgranBands';
import UtranBand from '../../android/telephony/AccessNetworkConstants/UtranBand';
import Class from '../../java/lang/Class';
import AccessNetworkType from '../../android/telephony/AccessNetworkConstants/AccessNetworkType';
import GeranBand from '../../android/telephony/AccessNetworkConstants/GeranBand';
import EutranBand from '../../android/telephony/AccessNetworkConstants/EutranBand';
export default class AccessNetworkConstants {
    public static class: Class<AccessNetworkConstants>;
    public static TRANSPORT_TYPE_WLAN: number;
    public static TRANSPORT_TYPE_WWAN: number;
    static EutranBand: typeof EutranBand;
    static AccessNetworkType: typeof AccessNetworkType;
    static NgranBands: typeof NgranBands;
    static GeranBand: typeof GeranBand;
    static UtranBand: typeof UtranBand;
}
