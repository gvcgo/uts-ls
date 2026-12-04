import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
export default class NfcA implements TagTechnology {
    public static class: Class<NfcA>;
    public constructor();
    public isConnected(): boolean;
    public getTag(): Tag;
    public transceive(param0: number[]): number[];
    public getSak(): number;
    public getMaxTransceiveLength(): number;
    public getTimeout(): number;
    public getAtqa(): number[];
    public setTimeout(param0: number): void;
    public close(): void;
    public connect(): void;
    public static get(param0: Tag): NfcA;
}
