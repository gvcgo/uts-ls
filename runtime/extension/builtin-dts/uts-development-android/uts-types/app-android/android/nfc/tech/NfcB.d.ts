import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
export default class NfcB implements TagTechnology {
    public static class: Class<NfcB>;
    public constructor();
    public isConnected(): boolean;
    public getTag(): Tag;
    public transceive(param0: number[]): number[];
    public getProtocolInfo(): number[];
    public getMaxTransceiveLength(): number;
    public getApplicationData(): number[];
    public close(): void;
    public connect(): void;
    public static get(param0: Tag): NfcB;
}
