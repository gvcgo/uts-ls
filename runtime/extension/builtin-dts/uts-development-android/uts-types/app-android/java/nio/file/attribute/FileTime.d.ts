import { TimeUnit } from '../../../../java/util/concurrent/TimeUnit';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Comparable from '../../../../java/lang/Comparable';
import Instant from '../../../../java/time/Instant';
export default class FileTime implements Comparable {
    public static class: Class<FileTime>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public toInstant(): Instant;
    public compareTo(param0: Object): number;
    public toMillis(): number;
    public to(param0: TimeUnit): number;
    public hashCode(): number;
    public compareTo(param0: FileTime): number;
    public static from(param0: number, param1: TimeUnit): FileTime;
    public static fromMillis(param0: number): FileTime;
    public static from(param0: Instant): FileTime;
}
