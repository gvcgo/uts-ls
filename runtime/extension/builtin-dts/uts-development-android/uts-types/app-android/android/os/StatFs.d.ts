import Class from '../../java/lang/Class';
export default class StatFs {
    public static class: Class<StatFs>;
    public constructor(param0: string);
    public getAvailableBlocks(): number;
    public restat(param0: string): void;
    public getBlockCountLong(): number;
    public getBlockSizeLong(): number;
    public getFreeBytes(): number;
    public getTotalBytes(): number;
    public getBlockCount(): number;
    public getFreeBlocks(): number;
    public getBlockSize(): number;
    public getAvailableBytes(): number;
    public getFreeBlocksLong(): number;
    public getAvailableBlocksLong(): number;
}
