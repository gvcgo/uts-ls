import Class from '../../java/lang/Class';
import NfcAdapter from '../../android/nfc/NfcAdapter';
export default class NfcEvent {
    public static class: Class<NfcEvent>;
    public peerLlcpMinorVersion: number;
    public peerLlcpMajorVersion: number;
    public nfcAdapter: NfcAdapter;
    public constructor();
}
