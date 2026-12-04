import Iterator from '../../java/util/Iterator';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import { FileWalkDirection } from '../../kotlin/io/FileWalkDirection';
import Sequence from '../../kotlin/sequences/Sequence';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import File from '../../java/io/File';
export default class FileTreeWalk implements Sequence {
    public static class: Class<FileTreeWalk>;
    public constructor(param0: File, param1: FileWalkDirection, param2: Function1<any>, param3: Function1<any>, param4: Function2<any>, param5: number, param6: number, param7: DefaultConstructorMarker);
    public constructor(param0: File, param1: FileWalkDirection);
    public constructor(param0: File, param1: FileWalkDirection, param2: number, param3: DefaultConstructorMarker);
    public iterator(): Iterator<any>;
    public maxDepth(param0: number): FileTreeWalk;
    public onLeave(param0: Function1<any>): FileTreeWalk;
    public onEnter(param0: Function1<any>): FileTreeWalk;
    public onFail(param0: Function2<any>): FileTreeWalk;
}
