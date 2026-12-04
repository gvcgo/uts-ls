import Class from '../../java/lang/Class';
import StructTimespec from '../../android/system/StructTimespec';
export default class StructStat {
    public static class: Class<StructStat>;
    public st_nlink: number;
    public st_size: number;
    public st_atim: StructTimespec;
    public st_ctim: StructTimespec;
    public st_ctime: number;
    public st_blocks: number;
    public st_rdev: number;
    public st_dev: number;
    public st_gid: number;
    public st_atime: number;
    public st_uid: number;
    public st_mtim: StructTimespec;
    public st_blksize: number;
    public st_ino: number;
    public st_mtime: number;
    public st_mode: number;
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: StructTimespec, param9: StructTimespec, param10: StructTimespec, param11: number, param12: number);
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number, param9: number, param10: number, param11: number, param12: number);
    public toString(): string;
}
