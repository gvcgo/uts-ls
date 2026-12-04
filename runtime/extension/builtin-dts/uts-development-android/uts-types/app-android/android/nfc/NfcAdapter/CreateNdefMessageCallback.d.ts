import NfcEvent from '../../../android/nfc/NfcEvent';
import Class from '../../../java/lang/Class';
import NdefMessage from '../../../android/nfc/NdefMessage';
export default interface CreateNdefMessageCallback {
    createNdefMessage(param0: NfcEvent): NdefMessage;
}
