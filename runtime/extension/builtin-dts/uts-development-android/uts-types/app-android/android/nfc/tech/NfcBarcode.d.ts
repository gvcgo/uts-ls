import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
export default class NfcBarcode implements TagTechnology {
    public static class: Class<NfcBarcode>;
    public static TYPE_UNKNOWN: number;
    public static TYPE_KOVIO: number;
    public constructor();
    public isConnected(): boolean;
    public getTag(): Tag;
    public getBarcode(): number[];
    public close(): void;
    public getType(): number;
    public connect(): void;
    public static get(param0: Tag): NfcBarcode;
}
