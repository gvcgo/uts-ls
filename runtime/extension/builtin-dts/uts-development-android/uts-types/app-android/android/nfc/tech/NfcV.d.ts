import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
export default class NfcV implements TagTechnology {
    public static class: Class<NfcV>;
    public constructor();
    public isConnected(): boolean;
    public getTag(): Tag;
    public getDsfId(): number;
    public transceive(param0: number[]): number[];
    public getMaxTransceiveLength(): number;
    public close(): void;
    public getResponseFlags(): number;
    public connect(): void;
    public static get(param0: Tag): NfcV;
}
