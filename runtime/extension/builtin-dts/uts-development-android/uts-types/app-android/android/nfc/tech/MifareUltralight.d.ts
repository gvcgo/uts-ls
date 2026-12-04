import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
export default class MifareUltralight implements TagTechnology {
    public static class: Class<MifareUltralight>;
    public static TYPE_UNKNOWN: number;
    public static PAGE_SIZE: number;
    public static TYPE_ULTRALIGHT_C: number;
    public static TYPE_ULTRALIGHT: number;
    public constructor();
    public transceive(param0: number[]): number[];
    public getTimeout(): number;
    public readPages(param0: number): number[];
    public close(): void;
    public writePage(param0: number, param1: number[]): void;
    public isConnected(): boolean;
    public getTag(): Tag;
    public getMaxTransceiveLength(): number;
    public setTimeout(param0: number): void;
    public getType(): number;
    public connect(): void;
    public static get(param0: Tag): MifareUltralight;
}
