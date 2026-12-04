import NfcEvent from '../../../android/nfc/NfcEvent';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default interface CreateBeamUrisCallback {
    createBeamUris(param0: NfcEvent): Uri[];
}
