import ComponentName from '../../../android/content/ComponentName';
import Class from '../../../java/lang/Class';
import NfcAdapter from '../../../android/nfc/NfcAdapter';
import Activity from '../../../android/app/Activity';
export default class NfcFCardEmulation {
    public static class: Class<NfcFCardEmulation>;
    public getNfcid2ForService(param0: ComponentName): string;
    public disableService(param0: Activity): boolean;
    public enableService(param0: Activity, param1: ComponentName): boolean;
    public registerSystemCodeForService(param0: ComponentName, param1: string): boolean;
    public unregisterSystemCodeForService(param0: ComponentName): boolean;
    public getSystemCodeForService(param0: ComponentName): string;
    public setNfcid2ForService(param0: ComponentName, param1: string): boolean;
    public static getInstance(param0: NfcAdapter): NfcFCardEmulation;
}
