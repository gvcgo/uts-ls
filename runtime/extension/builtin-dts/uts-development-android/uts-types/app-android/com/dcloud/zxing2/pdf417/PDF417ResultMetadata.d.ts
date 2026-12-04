import Class from '../../../../java/lang/Class';
export default class PDF417ResultMetadata {
    public static class: Class<PDF417ResultMetadata>;
    public constructor();
    public setSegmentIndex(param0: number): void;
    public getOptionalData(): number[];
    public getSegmentIndex(): number;
    public setOptionalData(param0: number[]): void;
    public setLastSegment(param0: boolean): void;
    public setFileId(param0: string): void;
    public isLastSegment(): boolean;
    public getFileId(): string;
}
