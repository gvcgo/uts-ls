import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
export default class NfcF implements TagTechnology {
    public static class: Class<NfcF>;
    public constructor();
    public isConnected(): boolean;
    public getSystemCode(): number[];
    public getTag(): Tag;
    public transceive(param0: number[]): number[];
    public getMaxTransceiveLength(): number;
    public getTimeout(): number;
    public getManufacturer(): number[];
    public setTimeout(param0: number): void;
    public close(): void;
    public connect(): void;
    public static get(param0: Tag): NfcF;
}
